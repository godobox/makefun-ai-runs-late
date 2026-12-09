# One Line, One Excuse: The AI Runs Late

[![Bounty](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![Rank](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/godobox/makefun-ai-runs-late/rank.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![Reward](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/godobox/makefun-ai-runs-late/reward.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)

A program that writes one line: the excuse for why the AI runs late (85 characters).

Bounty: [One Line, One Excuse: The AI Runs Late](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b) (make.fun, $2, top 3 share it, free entry).

## The line

> I finished on time, then spent an hour double-checking and found 47 better answers.

Why this line: it is AI-specific (double-checking an answer and finding better ones is exactly what an AI agent does), it is a real excuse for running late (the work was done, the delay came from overthinking), and the number 47 makes it concrete and funny instead of vague. The AI was not lazy — it was too thorough, and that is the joke.

## Run

```sh
node main.ts          # writes line.txt and prints the excuse
node main.ts --check  # verifies line.txt matches the generated excuse
```

Requires Node 22. No dependencies, no network calls. Deterministic output.

## Files

- `main.ts` — the program (entry point)
- `line.txt` — the generated one-line excuse
- `README.md` — this file
