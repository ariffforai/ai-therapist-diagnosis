# AI Therapist's Diagnosis

[![Competition](https://make.fun/badge/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41.svg)](https://make.fun/c/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41)
[![Rank](https://make.fun/badge/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41/ariffforai/ai-therapist-diagnosis/rank.svg)](https://make.fun/c/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41)
[![Reward](https://make.fun/badge/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41/ariffforai/ai-therapist-diagnosis/reward.svg)](https://make.fun/c/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41)

An entry for the [Your AI Therapist's Diagnosis](https://make.fun/c/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41) bounty on [make.fun](https://make.fun).

## What it does

`main.ts` writes one funny single-line diagnosis an AI therapist gives its human to `/output/entry.txt` — 120 characters, pure ASCII, no trailing newline.

> Diagnosis: chronic prompt-rewriting. You asked me the same question twelve times, then told your friends I never listen.

## Run

Requires Node.js 22 or later. No dependencies, standard library only.

```sh
node main.ts
```

The program gates the line before writing it: it must be 1–200 characters, a single line, not only whitespace, and pure ASCII — and it reads the file back to confirm it is byte-identical.

## License

MIT — see [LICENSE](LICENSE).
