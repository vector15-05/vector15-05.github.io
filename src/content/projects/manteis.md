---
order: 4
title: Manteis
short: a 7B model fine-tuned on fantasy novels
summary: A 7B language model adapted to the style of the Percy Jackson books, small enough to run on a laptop GPU.
stack: [PyTorch, Unsloth, QLoRA, Qwen2.5-7B, PyMuPDF, Ollama]
links:
  - { label: Source, url: "https://github.com/vector15-05/Manteis" }
---

Manteis continues a story from an opening passage, in the voice of the Percy Jackson books. It was a way to learn continued pretraining from start to finish: preparing text, training on a single modest GPU, and running the result locally.

## How it works

**Preparing the text.** A script reads each PDF's table of contents to find where the story starts and ends, and falls back to page heuristics when there isn't one. It removes headers, footers and front matter, then splits each book into chunks of about 750 words.

**Training.** Qwen2.5-7B is loaded in 4-bit and trained with QLoRA at rank 32. Only about 1% of its parameters are updated, which lets it fit on one 15 GB T4. Text is packed into 2,048-token sequences so little of each batch is wasted.

**Running it.** The finished model is exported as a 3.3 GB file for Ollama, sized for a GPU with 4 GB of memory.

## Results

Validation loss on held-out chunks of the same books, recorded every 25 steps:

| Step | Validation loss |
| ---: | ---: |
| 25 | 2.370 |
| 50 | 2.326 |
| 75 | 2.303 |
| 100 | 2.291 |
| 125 | 2.286 |

Most of the gain came early, and the curve was nearly flat by the end.

## Current limits

- Loss shows the model fits the text better. It doesn't show the stories are better, and I haven't run a blind comparison.
- It continues text and doesn't follow instructions.
- The books belong to Rick Riordan and their publishers. The source text and model weights aren't in the repository.
