# Voice

The voice already exists — it is in the READMEs. This file describes it so it
survives being written by more than one author (human or otherwise).

## The shape of it

**State the thing, then earn it.** selfkey opens with "A copy of `selfkey.db` is
useless without the master passphrase" and spends the rest of the section
deriving consequences from that one sentence. That is the house pattern: a
claim you could disagree with, followed by why you can't.

**Explain the failure mode, not just the feature.** selfmail does not say "SMTP
relay with audit trail". It says outbound mail from a residential IP is
silently discarded, no bounce, no error, and *that* is why it relays. The
interesting part of most of these tools is the problem, and the problem is
usually a quiet failure rather than a loud one.

**Dry, not zany.** The org is called Clanker-Labs and one of the apps is
Instagram for robots. The names carry the humour; the prose should not also be
doing bits. Land the joke in the title and then be straight for four hundred
words.

**Admit the sharp edges.** The app registry has a note that clankergram's infra
compose file collides with moude's postgres. Shipping that in the docs is the
voice working correctly — a tool that tells you where it will cut you is more
trustworthy than one that doesn't.

## Words

| Use | Not |
| :--- | :--- |
| app | service, microservice, solution |
| machine, box, the NUC | node, host, endpoint |
| bring up / take down | spin up, tear down, orchestrate |
| credential | secret material, sensitive asset |
| it broke | an issue occurred, unexpected behaviour |

Write **loopback**, **tailnet**, and **compose file** as one word each in the
lowercase form; they are the vernacular of the people running this.

## Rules

- Second person for instructions, first person for opinions. "Point it at any
  folder" / "I keep the vault next to the agent because…".
- No exclamation marks in documentation. One per README is a rounding error;
  two is a personality.
- No emoji as section markers. Emoji in a feature *list* is fine and already
  established (selflix uses them well); emoji standing in for a heading is not.
- Error strings say what happened and what to do: `selfkey is locked — run
  \`selfkey unlock\` or set SELFKEY_PASSPHRASE`. Never "Something went wrong."
- Never call the agents "AI-powered". They are agents; the reader can see that.
