---
order: 2
title: Shirabe
short: a stock research agent for the terminal
summary: A terminal research agent for Indian and US stocks. The calculations happen in code, never in the model.
stack: [Python, Gemini, SQLite, NumPy, Pydantic, Textual]
links:
  - { label: Source, url: "https://github.com/vector15-05/Shirabe" }
---

Ask Shirabe why a stock moved, how two banks compare, or whether your reason for buying still holds. It looks up market data, does the maths in Python and explains the result. It gives analysis only: no trades and no buy or sell advice.

I wrote the agent loop by hand, without a framework, to understand each part of it.

## How it works

Each question starts with a cheaper model drafting a short plan as validated JSON. The main model follows that plan and calls tools until it can answer. There are 13 tools, covering prices, comparisons, news, your watchlist and your notes.

The loop has firm limits:

- It takes at most 8 steps, then makes one last call with tools switched off to force an answer.
- Large tool results are cut to size, with a note telling the model to ask for less.
- Tool errors go back to the model as data, so it can try something else.
- A failed turn leaves the conversation as it was.

## The hard parts

**Search that knows when to return nothing.** Notes are searched by meaning, and the first similarity cutoff let everything through. I tuned it on a labelled set of queries. The new cutoff removed 25 of 34 irrelevant results and kept every relevant result in the top three.

**Checking the numbers.** An answer can sound right with a made-up figure in it. The eval suite has 26 cases on frozen market data and traces every number in an answer back to a tool result. Seven ablations switch parts off, such as the planner or memory, to show what each one adds.

Another 318 tests run offline, with no API key.

## Current limits

- The eval suite is built, but I don't have a full-suite pass rate to report yet.
- Prices are delayed by about 15 minutes and come from an unofficial source that can break.
- Fundamentals for Indian companies are sometimes incomplete.
