---
order: 3
title: Zelos
short: a real-time backend for multiplayer quizzes
summary: A backend for live multiplayer quizzes, where the server runs the clock and Redis keeps score.
stack: [TypeScript, Bun, WebSockets, Redis, Postgres, Drizzle, Zod]
links:
  - { label: Source, url: "https://github.com/vector15-05/Zelos" }
---

Zelos runs Kahoot-style quizzes. A host opens a room, players join with a five-digit PIN, and everyone gets each question at the same time over WebSockets.

## How it works

Postgres holds what should last: quizzes, questions and match results. Redis holds the game while it's being played.

When a host opens a room, its questions are copied from Postgres into Redis. From then on, questions, players and scores are all read from Redis. When the host ends the game, the final leaderboard is written to Postgres in one batch and the room is deleted. Cached questions also expire after two hours, in case a host never ends the game.

## The hard parts

**Enforcing the deadline.** The server starts a timer with each question and rejects answers that arrive after it runs out. It also works out the speed bonus from its own clock, so a player’s device can’t claim a faster time. When time runs out, it sends the leaderboard to the whole room.

**Scoring many players at once.** Scores live in a Redis sorted set. Adding points is a single atomic operation, so two answers arriving together can't overwrite each other, and the leaderboard is always in order. Each player’s first answer to a question is the only one that counts.

**Dropped connections.** A player who reconnects is checked against the room's player list, then sent the current question and the time left.

Messages are checked with Zod before the game logic sees them, and only the host's connection can start, advance or end a game.

## Current limits

- It's a backend only. The player and host screens aren't built yet.
- Timers and connections live in one server's memory, so a room can't be shared between servers.
- Players are identified only by name, so someone with the room PIN could join under another player's name.
