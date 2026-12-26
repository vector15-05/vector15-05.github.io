---
order: 1
title: PaperSpeedrun
short: arXiv papers into narrated short videos
summary: Paste an arXiv ID and get a narrated 60–90 second video, with captions and the paper’s own figures.
stack: [TypeScript, Bun, Gemini, BullMQ, Postgres, Docker, AWS EC2]
links:
  - { label: Try it live, url: "https://paperspeedrun.duckdns.org" }
  - { label: Source, url: "https://github.com/vector15-05/PaperSpeedrun" }
---

Papers are slow to get into. PaperSpeedrun reads one and turns it into a short vertical video: Gemini writes the narration, a self-hosted speech model voices it, and ffmpeg adds captions and figures over gameplay footage. Anyone can browse the gallery or submit a paper on the live site.

## How it works

The pipeline has four stages, each with its own queue and worker.

1. **Fetch** gets the PDF and LaTeX source from arXiv, then extracts the figures with their captions. It numbers them the way LaTeX does, so figure 4 really is the paper's figure 4.
2. **Script** has Gemini read the PDF and return the narration as JSON, with a figure for each segment.
3. **Speech** voices each segment with Kokoro-82M on CPU and records when each word is spoken.
4. **Render** combines gameplay, figures and word-by-word captions into a vertical video.

A job carries only two IDs. Each worker reads what it needs from Postgres and storage, does its stage, then queues the next one.

## The hard parts

**Keeping the model inside the lines.** The JSON schema lists the paper's real figure IDs, so Gemini can't cite a figure that doesn't exist. Each draft is checked for length, leftover LaTeX and phrases that don't work out loud. If a check fails, the specific errors go back to the model to fix.

**Failing without starting over.** A stage writes its output only after it succeeds, and running it twice is safe. If rendering fails, only rendering is retried. The script and speech are already saved.

**Running it in public.** Ten containers share one EC2 instance, and only the Caddy proxy is reachable from the internet. Each visitor can submit 3 new papers an hour, with 20 a day across the site, which also caps the Gemini bill. The project has 132 tests, which run in CI on every push.

## What it still gets wrong

Nothing checks the script's facts against the paper yet, and it makes mistakes. In the video about the Mamba paper, it says Mamba matches Transformers twice its size at 5 times the throughput. The paper's throughput figure is for Transformers of similar size.

Next up is a hand-labelled set of claims from about 10 papers, then a stage that checks each claim against the source. I'll publish error rates once they're measured.
