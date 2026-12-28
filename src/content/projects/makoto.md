---
order: 2
title: Makoto
short: agents that test a paper’s claim on your GPU
summary: Give it a machine learning paper and it tests one claim on your own GPU. Agents write the experiment, and plain code decides whether the claim held up.
stack: [Python, LangGraph, LangChain, Docker, PyTorch, Pydantic, Textual, MCP]
links:
  - { label: Source, url: "https://github.com/vector15-05/Makoto" }
---

Makoto (誠) means sincerity, or truth. You give it an arXiv ID, and it picks out one main claim, writes an experiment to test it, runs that experiment in a sandbox and reports the result with the code behind it. It works with 4 GB of GPU memory.

## How it works

Four agents share the work. A Reader extracts the claim, an Engineer writes the experiment, an Auditor checks the code and results, and a Lead chooses the next step from a list of allowed ones.

1. The Reader's version of the claim comes to you first, with the target number and every assumption. No code is written until you approve it, and you can send it back with feedback.
2. The Engineer's code gets a short smoke test. If that fails, the Lead can send it back for another attempt.
3. The full experiment runs with three random seeds by default, within a limit on GPU time.
4. The Auditor looks for data leakage, hardcoded results and departures from the paper.
5. Code compares the average with the paper's number and gives a verdict.

Every step is saved, so an interrupted run continues where it stopped. You can follow and approve runs in a terminal app, or read them from Claude Code over MCP.

## The hard parts

**Not giving away the answer.** An Engineer that knows the target could aim for it. Makoto removes the number from what the Engineer and Lead see, comparing by value so that 98.4, 98.40% and 0.984 are all caught. If the target turns up in the generated code anyway, the Auditor is told which line.

**Running code nobody has read.** Generated code only runs in Docker, as a normal user on a read-only system, with no keys and with limits on memory, time, processes and disk. The experiment has no network access. Only the script that downloads the data does.

**A wrong verdict on a sound paper.** My first real run tested fastText on AG News, where the paper reports 92.5% accuracy. Makoto got 72.9% and said the claim was not reproduced. The paper doesn't give a batch size, the Reader had assumed a poor one, and the Auditor missed it. I started a new run and corrected the setup at the approval step. That one averaged 92.25% and reproduced the claim.

The 412 tests run offline, with no GPU, Docker or API key.

## Current limits

- The only paper it has finished so far is fastText. I've built a benchmark of four papers, two of them altered to make a false claim, but haven't completed it yet.
- It tests one claim with a few seeds, which is not strong statistical evidence.
- Hiding the target can't stop a model from remembering a famous result.
- Docker lowers the risk of running unknown code but doesn't remove it.
