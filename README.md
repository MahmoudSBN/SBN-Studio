# SBN Design

A responsive independent design studio website built with Next.js, React, and Tailwind CSS.

## Run locally

Install Node.js 20 or newer, then run

```sh
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The existing `dev`, `build`, `start`, and `check` scripts remain available.

On Windows, the **SBN Design Local Preview** scheduled task starts `scripts/start-preview.ps1 -Watch` at sign-in and keeps the local preview running. It uses `.data/preview-runtime/node.exe` and the project’s installed Next.js dependencies. The task waits for the OneDrive project files to become available. Open [the homepage](http://127.0.0.1:3000/) to start at the hero. This address works on this computer while the preview is running. To disable automatic launch, disable the task in Windows Task Scheduler. Run `scripts/install-preview-task.ps1` to recreate the task once the local runtime and dependencies are present.

## Portfolio

The gallery uses the supplied covers and supporting images in `public/projects/Birdesta` and `public/projects/Innovatech`. The three remaining entries are labeled upcoming. Edit `lib/studio.ts` to update project details and services. The logo is served directly from `public/sbn-logo.webp.png` with its original proportions.

## Contact

The contact endpoint validates and stores inquiries in `.data/inquiries.jsonl`, which is excluded from version control. Hosted deployments need a persistent writable filesystem or a replacement database or email integration.

No social links are listed because no verified profiles were provided.
