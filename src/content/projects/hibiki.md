---
order: 5
title: Hibiki
short: a video player that draws in text
summary: A video player that draws every frame as text, right in the terminal, with sound.
stack: [Go, FFmpeg, mpv]
links:
  - { label: Watch the demo, url: "https://x.com/_vector15/status/2063297998654984465" }
  - { label: Source, url: "https://github.com/vector15-05/Hibiki" }
---

Hibiki plays a video as ASCII art at 30 frames a second while the soundtrack plays alongside. It uses only Go's standard library, plus ffmpeg and mpv.

The animation on this page uses the same method in your browser: a small greyscale picture becomes a 100 by 40 grid of characters, using Hibiki's own set of ten.

## How it works

1. **Decode.** ffmpeg scales the video to 100 by 40 pixels and streams it as raw greyscale, one byte per pixel.
2. **Convert.** Each byte, from 0 to 255, picks one of ten characters from a blank space up to `@`.
3. **Draw.** A 30-per-second ticker prints each frame.

## The hard parts

**Reading whole frames.** There's no file format to parse, only a stream of bytes. Every frame is exactly 4,000 bytes, so the player waits for all 4,000 before drawing. A partial read would shift every row after it.

**Avoiding flicker.** Clearing the terminal between frames makes it flash. Hibiki moves the cursor back to the top corner and draws over the old frame.

**Leaving the terminal clean.** Pressing Ctrl+C stops both ffmpeg and mpv and restores the cursor.

## Current limits

- The picture size is fixed at 100 by 40 and doesn't adapt to your terminal.
- Sound runs in a separate process with no shared clock, so it can drift from the picture on a slow machine.
