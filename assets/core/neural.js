/* The neural core — a living network you can address.
 * Clanker-Labs/branding · brand/core.md
 *
 * A sphere of nodes, edges between near neighbours, and signals travelling
 * along them. The rings-and-orb version read as a *button*; this reads as a
 * mind, and the difference is entirely that you can see something moving
 * BETWEEN parts rather than the parts moving together.
 *
 * ## On the loop
 *
 * The CSS-only version of this component argued that a requestAnimationFrame
 * loop runs for as long as a dashboard is open, on a machine that has been
 * OOM-killed. That argument was right about the risk and wrong about the
 * source: what actually exhausted this box was many browser instances, image
 * builds and servers at once, not one canvas.
 *
 * A network cannot be drawn without a loop, so the loop is here — and the
 * mitigations are real rather than asserted:
 *
 *   * It stops when the tab is hidden. A backgrounded dashboard costs zero.
 *   * It stops when the canvas scrolls out of view (IntersectionObserver).
 *   * Device pixel ratio is capped at 2; above that the pixel count triples
 *     for a glow nobody can see.
 *   * `prefers-reduced-motion` draws ONE frame and stops. Still legible,
 *     because depth and colour carry the state, not the movement.
 *   * `destroy()` exists and the callers use it.
 */
(function (global) {
  "use strict";

  /* Hue fallbacks mirror core.css, which mirrors Unchained-Labs/branding
     `tokens/tokens.css`. They are only reached when the host page defines no
     palette at all — see resolveHues() below, which prefers the live
     `--core-*` custom properties so the canvas build and the CSS build of the
     same component can never disagree about what colour "thinking" is. */
  const STATES = {
    idle:      { hue: [0, 168, 136],   spin: 0.075, rate: 0.85, glow: 0.90, jitter: 0.10 },
    listening: { hue: [0, 212, 170],   spin: 0.110, rate: 2.20, glow: 1.15, jitter: 0.16 },
    thinking:  { hue: [232, 179, 57],  spin: 0.300, rate: 4.20, glow: 1.10, jitter: 0.30 },
    speaking:  { hue: [232, 237, 242], spin: 0.100, rate: 2.20, glow: 1.00, jitter: 0.22 },
    alert:     { hue: [229, 72, 77],   spin: 0.030, rate: 0.30, glow: 1.00, jitter: 0.05 },
  };

  /* Accepts the two forms getComputedStyle actually hands back for a custom
     property: the literal hex an author wrote, or an rgb()/rgba() string when
     the browser resolved it. Returns null on anything else rather than a
     black triple, so a typo falls back to the documented hue instead of
     silently painting the core invisible against its own background. */
  function parseColour(str) {
    if (!str) return null;
    const s = str.trim();
    let m = /^#([0-9a-f]{3})$/i.exec(s);
    if (m) return [0, 1, 2].map((i) => parseInt(m[1][i] + m[1][i], 16));
    m = /^#([0-9a-f]{6})(?:[0-9a-f]{2})?$/i.exec(s);
    if (m) return [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16));
    m = /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i.exec(s);
    if (m) return [1, 2, 3].map((i) => Math.round(parseFloat(m[i])));
    return null;
  }

  /* Read the state hues off the element once it is in the document and
     carrying `.clanker-core`, so it inherits whatever `--ul-*` palette the
     host page defines. */
  function resolveHues(el) {
    const cs = global.getComputedStyle(el);
    const out = {};
    for (const name of Object.keys(STATES)) {
      out[name] = parseColour(cs.getPropertyValue("--core-" + name)) || STATES[name].hue;
    }
    return out;
  }

  const NODES = 88;          // enough to read as a network, few enough to stay cheap
  const NEIGHBOURS = 4;      // edges per node before dedup
  const MAX_DPR = 2;

  /* Fibonacci sphere: the only trivial way to scatter points on a sphere
     EVENLY. Random spherical coordinates clump at the poles, and the clumping
     is the first thing the eye notices — it reads as a rendering mistake. */
  function sphere(n) {
    const pts = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const th = golden * i;
      pts.push({ x: Math.cos(th) * r, y: y, z: Math.sin(th) * r,
                 // Per-node phase, so nodes breathe out of step. In step they
                 // read as one object flashing rather than as many parts.
                 phase: Math.random() * Math.PI * 2 });
    }
    return pts;
  }

  function edgesOf(pts, k) {
    const seen = new Set();
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const d = [];
      for (let j = 0; j < pts.length; j++) {
        if (i === j) continue;
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, dz = pts[i].z - pts[j].z;
        d.push([dx * dx + dy * dy + dz * dz, j]);
      }
      d.sort((a, b) => a[0] - b[0]);
      for (let n = 0; n < k && n < d.length; n++) {
        const j = d[n][1];
        // Undirected: an edge stored twice is drawn twice, at double opacity,
        // and the graph ends up looking arbitrarily uneven.
        const key = i < j ? i + ":" + j : j + ":" + i;
        if (seen.has(key)) continue;
        seen.add(key);
        out.push([i, j]);
      }
    }
    return out;
  }

  class NeuralCore {
    constructor(el, opts) {
      opts = opts || {};
      this.el = el;
      this.canvas = document.createElement("canvas");
      this.canvas.className = "clanker-core__canvas";
      el.classList.add("clanker-core", "clanker-core--neural");
      el.appendChild(this.canvas);
      this.ctx = this.canvas.getContext("2d");

      this.nodes = sphere(opts.nodes || NODES);
      this.edges = edgesOf(this.nodes, opts.neighbours || NEIGHBOURS);
      this.signals = [];
      this.rot = 0;
      this.tilt = -0.35;
      this._level = 0;
      this._running = false;
      this._last = 0;
      this._raf = null;

      // Resolved after the class is on the element and it is in the DOM, so
      // the cascade has actually run; before setState, which consumes it.
      this._hues = resolveHues(el);

      this.setState(el.dataset.state || "idle");
      this._fit();

      this._onResize = () => this._fit();
      global.addEventListener("resize", this._onResize);

      // Two independent reasons to stop, because they are genuinely different:
      // a hidden tab and a scrolled-past canvas.
      this._onVis = () => (document.hidden ? this.stop() : this.start());
      document.addEventListener("visibilitychange", this._onVis);

      if (global.IntersectionObserver) {
        this._io = new IntersectionObserver((entries) => {
          if (entries[0].isIntersecting) {
            // Now it definitely has a box. Re-measure before drawing, in case
            // the first fit ran against a detached element.
            this._fit();
            if (this._reduced) this._draw(0);
          }
          entries[0].isIntersecting && !document.hidden ? this.start() : this.stop();
        }, { threshold: 0.01 });
        this._io.observe(el);
      }

      this._reduced = global.matchMedia
        && global.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (this._reduced) this._draw(0);   // one frame, then never again
      else this.start();
    }

    _fit() {
      const dpr = Math.min(global.devicePixelRatio || 1, MAX_DPR);
      const box = this.el.getBoundingClientRect();
      let size = Math.min(box.width, box.height);
      if (!size) {
        // Attached before it was in the document, which is the normal case for
        // a component built and then appended. A detached element measures
        // zero, the canvas becomes 0x0, and the result is a blank box that
        // looks like a broken renderer rather than a timing problem.
        //
        // Fall back to the declared size, and re-fit when the observer says it
        // is actually on screen.
        const declared = parseFloat(
          getComputedStyle(this.el).getPropertyValue("--core-size"));
        size = declared || 220;
      }
      size = Math.max(1, size);
      this.canvas.width = Math.round(size * dpr);
      this.canvas.height = Math.round(size * dpr);
      this.canvas.style.width = this.canvas.style.height = size + "px";
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.size = size;
    }

    setState(state) {
      if (!STATES[state]) {
        console.warn("neural core: unknown state " + state
          + "; expected " + Object.keys(STATES).join(", "));
        return this;
      }
      this.el.dataset.state = state;
      const next = Object.assign({}, STATES[state], {
        hue: (this._hues && this._hues[state]) || STATES[state].hue,
      });
      // Transitioned rather than snapped, so a state change is something you
      // can SEE happening and therefore know the direction of.
      this._target = next;
      if (!this._cfg) this._cfg = Object.assign({}, next, { hue: next.hue.slice() });
      if (state === "alert") this._alertAt = performance.now();
      if (state !== "listening") this._level = 0;
      return this;
    }

    get state() { return this.el.dataset.state; }

    setLevel(level) {
      const next = Math.max(0, Math.min(1, Number(level) || 0));
      // Rise instantly, fall gradually — that is how hearing works, and a
      // symmetric smoother makes speech look like it lags the speaker.
      this._level = next > this._level ? next : this._level * 0.85 + next * 0.15;
      return this;
    }

    listenTo(stream, AudioCtx) {
      const Ctx = AudioCtx || global.AudioContext || global.webkitAudioContext;
      if (!Ctx) return function () {};
      const ctx = new Ctx();
      const an = ctx.createAnalyser();
      an.fftSize = 512;
      an.smoothingTimeConstant = 0.8;
      ctx.createMediaStreamSource(stream).connect(an);
      const buf = new Uint8Array(an.frequencyBinCount);
      const self = this;
      // Sampled inside the existing draw loop rather than in a second rAF:
      // two loops for one animation is twice the wakeups for no extra fidelity.
      this._sample = function () {
        an.getByteTimeDomainData(buf);
        let sum = 0;
        for (let i = 0; i < buf.length; i++) {
          const v = (buf[i] - 128) / 128;
          sum += v * v;
        }
        self.setLevel(Math.sqrt(sum / buf.length) * 3.2);
      };
      return function stop() {
        self._sample = null;
        self.setLevel(0);
        ctx.close().catch(function () {});
      };
    }

    start() {
      if (this._running || this._reduced) return this;
      this._running = true;
      this._last = performance.now();
      const step = (t) => {
        if (!this._running) return;
        const dt = Math.min(0.05, (t - this._last) / 1000);   // clamp: a
        this._last = t;                                        // backgrounded
        this._draw(dt);                                        // tab returns a
        this._raf = global.requestAnimationFrame(step);        // huge delta
      };
      this._raf = global.requestAnimationFrame(step);
      return this;
    }

    stop() {
      this._running = false;
      if (this._raf) global.cancelAnimationFrame(this._raf);
      this._raf = null;
      return this;
    }

    destroy() {
      this.stop();
      global.removeEventListener("resize", this._onResize);
      document.removeEventListener("visibilitychange", this._onVis);
      if (this._io) this._io.disconnect();
      this.canvas.remove();
    }

    _spawn() {
      if (!this.edges.length) return;
      const e = (Math.random() * this.edges.length) | 0;
      this.signals.push({ e: e, t: 0, v: 0.7 + Math.random() * 0.9,
                          back: Math.random() < 0.5 });
    }

    _draw(dt) {
      const ctx = this.ctx, s = this.size, half = s / 2;
      const cfg = this._cfg, target = this._target;

      // Ease the config toward the target: colour and speed change over about
      // half a second rather than jumping.
      const k = Math.min(1, dt * 4);
      for (let i = 0; i < 3; i++) cfg.hue[i] += (target.hue[i] - cfg.hue[i]) * k;
      cfg.spin += (target.spin - cfg.spin) * k;
      cfg.rate += (target.rate - cfg.rate) * k;
      cfg.glow += (target.glow - cfg.glow) * k;
      cfg.jitter += (target.jitter - cfg.jitter) * k;

      if (this._sample) this._sample();

      const level = this._level;
      this.rot += dt * (cfg.spin + level * 0.12);
      const now = performance.now() / 1000;

      // Alert: one expansion, then still. Repeating it would make it wallpaper
      // — the eye adapts to periodic motion within about a minute.
      let burst = 0;
      if (this.state === "alert" && this._alertAt) {
        const age = (performance.now() - this._alertAt) / 700;
        if (age < 1) burst = Math.sin(age * Math.PI) * 0.16;
      }

      const radius = half * (0.72 + level * 0.06 + burst);
      const [r, g, b] = cfg.hue.map((v) => Math.round(v));
      const rgb = r + "," + g + "," + b;

      ctx.clearRect(0, 0, s, s);
      // Additive: overlapping edges and signals accumulate into light instead
      // of painting over each other. This is what makes it read as glow rather
      // than as a wireframe drawing.
      ctx.globalCompositeOperation = "lighter";

      // --- project -------------------------------------------------------
      const cos = Math.cos(this.rot), sin = Math.sin(this.rot);
      const ct = Math.cos(this.tilt), st = Math.sin(this.tilt);
      const P = this.nodes.map((n) => {
        const x1 = n.x * cos - n.z * sin;
        const z1 = n.x * sin + n.z * cos;
        const y1 = n.y * ct - z1 * st;
        const z2 = n.y * st + z1 * ct;
        // Perspective, mild. Strong perspective on a sphere this small reads
        // as a fisheye rather than as depth.
        const p = 1 / (1.9 - z2 * 0.45);
        const wob = Math.sin(now * 1.2 + n.phase) * cfg.jitter * 0.04;
        return {
          x: half + x1 * radius * p * (1 + wob),
          y: half + y1 * radius * p * (1 + wob),
          d: (z2 + 1) / 2,                       // 0 far … 1 near
          r: (1.1 + p * 1.5) * (0.7 + 0.5 * Math.sin(now * 1.6 + n.phase)),
        };
      });

      // --- edges ---------------------------------------------------------
      ctx.lineWidth = 1;
      for (let i = 0; i < this.edges.length; i++) {
        const a = P[this.edges[i][0]], c = P[this.edges[i][1]];
        // Depth cue on OPACITY, not colour. Fading to a different hue with
        // distance turns a monochrome network into a gradient and loses the
        // one thing the hue is carrying, which is state.
        const depth = (a.d + c.d) / 2;
        ctx.strokeStyle = "rgba(" + rgb + "," + (0.06 + depth * 0.34 * cfg.glow).toFixed(3) + ")";
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(c.x, c.y);
        ctx.stroke();
      }

      // --- signals -------------------------------------------------------
      // The living part. Nodes that pulse in place look like a decoration;
      // something moving BETWEEN them looks like thought.
      this._acc = (this._acc || 0) + dt * cfg.rate * 26;
      while (this._acc > 1) { this._acc -= 1; this._spawn(); }

      for (let i = this.signals.length - 1; i >= 0; i--) {
        const sig = this.signals[i];
        sig.t += dt * sig.v;
        if (sig.t >= 1) { this.signals.splice(i, 1); continue; }
        const e = this.edges[sig.e];
        const a = P[sig.back ? e[1] : e[0]], c = P[sig.back ? e[0] : e[1]];
        const t = sig.t;
        const x = a.x + (c.x - a.x) * t, y = a.y + (c.y - a.y) * t;
        const depth = a.d + (c.d - a.d) * t;
        // Fade in and out at the ends so a signal does not pop into existence
        // at a node — arriving and departing are the readable parts.
        const fade = Math.sin(t * Math.PI);
        const rad = (1.2 + depth * 1.8) * fade;
        const grad = ctx.createRadialGradient(x, y, 0, x, y, rad * 4);
        grad.addColorStop(0, "rgba(255,255,255," + (0.9 * fade * cfg.glow).toFixed(3) + ")");
        grad.addColorStop(0.4, "rgba(" + rgb + "," + (0.55 * fade * cfg.glow).toFixed(3) + ")");
        grad.addColorStop(1, "rgba(" + rgb + ",0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, rad * 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // --- nodes ---------------------------------------------------------
      for (let i = 0; i < P.length; i++) {
        const p = P[i];
        ctx.fillStyle = "rgba(" + rgb + "," + (0.22 + p.d * 0.95 * cfg.glow).toFixed(3) + ")";
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.4, p.r * (0.5 + p.d * 0.6)), 0, Math.PI * 2);
        ctx.fill();
      }

      // --- core ----------------------------------------------------------
      const coreR = radius * (0.16 + level * 0.05 + burst * 0.5);
      const cg = ctx.createRadialGradient(half, half, 0, half, half, coreR * 3.4);
      cg.addColorStop(0, "rgba(255,255,255," + (0.95 * cfg.glow).toFixed(3) + ")");
      cg.addColorStop(0.22, "rgba(" + rgb + "," + (0.7 * cfg.glow).toFixed(3) + ")");
      cg.addColorStop(1, "rgba(" + rgb + ",0)");
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(half, half, coreR * 3.4, 0, Math.PI * 2);
      ctx.fill();

      // --- HUD arcs ------------------------------------------------------
      // Counter-rotating, so the whole thing is not one rigid body. Gaps are
      // what make rotation visible: a complete circle turning is
      // indistinguishable from a circle standing still.
      ctx.globalCompositeOperation = "lighter";
      ctx.lineWidth = 1;
      const arcs = [
        { r: 0.92, from: 0.15, to: 1.5, dir: -0.5, a: 0.34 },
        { r: 0.97, from: 2.1, to: 3.4, dir: 0.32, a: 0.24 },
        { r: 0.87, from: 4.0, to: 5.1, dir: -0.8, a: 0.20 },
      ];
      for (const arc of arcs) {
        const off = this.rot * arc.dir * 6;
        ctx.strokeStyle = "rgba(" + rgb + "," + (arc.a * cfg.glow).toFixed(3) + ")";
        ctx.beginPath();
        ctx.arc(half, half, half * arc.r, arc.from + off, arc.to + off);
        ctx.stroke();
      }
      // Ticks: the fine detail that reads as instrumentation rather than
      // ornament. Sparse on purpose — a full dial is a clock face.
      ctx.strokeStyle = "rgba(" + rgb + "," + (0.22 * cfg.glow).toFixed(3) + ")";
      for (let i = 0; i < 36; i++) {
        if (i % 3) continue;
        const ang = (i / 36) * Math.PI * 2 - this.rot * 0.4;
        const r1 = half * 0.97, r2 = half * (i % 9 ? 0.94 : 0.90);
        ctx.beginPath();
        ctx.moveTo(half + Math.cos(ang) * r1, half + Math.sin(ang) * r1);
        ctx.lineTo(half + Math.cos(ang) * r2, half + Math.sin(ang) * r2);
        ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";
    }
  }

  NeuralCore.attach = function (elOrSelector, opts) {
    const el = typeof elOrSelector === "string"
      ? document.querySelector(elOrSelector) : elOrSelector;
    if (!el) throw new Error("neural core: no element for " + elOrSelector);
    return new NeuralCore(el, opts);
  };
  NeuralCore.STATES = Object.keys(STATES);

  if (typeof module !== "undefined" && module.exports) module.exports = NeuralCore;
  else global.NeuralCore = NeuralCore;
})(typeof window !== "undefined" ? window : globalThis);
