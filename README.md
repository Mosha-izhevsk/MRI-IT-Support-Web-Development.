# Profile website creation

*Automatically synced with your [v0.app](https://v0.app) deployments*

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/moshas-projects-b0cdff7e/v0-profile-website-creation)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.app-black?style=for-the-badge)](https://v0.app/chat/projects/rlkH7yUp3w7)

## Overview

This repository will stay in sync with your deployed chats on [v0.app](https://v0.app).
Any changes you make to your deployed app will be automatically pushed to this repository from [v0.app](https://v0.app).

## Deployment

Copy `.env.example` to `.env.local` for local development and add fresh provider keys there. In deployment, set `NEXT_PUBLIC_SITE_URL` to the canonical production origin (for example, `https://your-domain.example`). Vercel deployments can fall back to `VERCEL_URL`; setting `NEXT_PUBLIC_SITE_URL` is recommended when using a custom domain. Configure `OMDB_API_KEY` and `OPENWEATHER_API_KEY` as server-only environment variables to enable the demo API routes; do not use `NEXT_PUBLIC_` prefixes for these keys. Rotate the previously exposed keys with their providers. The production build is `pnpm build`, and the generated sitemap and robots file are available at `/sitemap.xml` and `/robots.txt`.

Your project is live at:

**[https://vercel.com/moshas-projects-b0cdff7e/v0-profile-website-creation](https://vercel.com/moshas-projects-b0cdff7e/v0-profile-website-creation)**

## Build your app

Continue building your app on:

**[https://v0.app/chat/projects/rlkH7yUp3w7](https://v0.app/chat/projects/rlkH7yUp3w7)**

## How It Works

1. Create and modify your project using [v0.app](https://v0.app)
2. Deploy your chats from the v0 interface
3. Changes are automatically pushed to this repository
4. Vercel deploys the latest version from this repository
