# A Byte of Life · Ralph Li

Astro + Markdown → GitHub Actions → GitHub Pages. No Notion credentials required.

## Write

Keep private drafts in `drafts/` (ignored by Git). **Everything committed to this repository is public.** Publish by copying a finished post to `src/content/posts/my-first-post.md`:

```md
---
title: "My first post"
date: "2026-06-24"
tags: [Notes, Life]
description: "A short introduction for the timeline, gallery and RSS feed."
# Optional: cover: ./images/example.png
---

Your article goes here.
```

Use a unique lowercase filename with hyphens. Keep `1.md`, `2.md` and `3.md` unchanged as filenames to preserve existing links. Place images in `src/content/posts/images/` and reference them as `![Description](./images/example.png)`. Edit `src/content/about.md` for About.

The latest post shows an extended excerpt on the timeline. Insert `<!--more-->` on its own line between paragraphs to mark the end of the preview. Without a marker, the first four top-level blocks appear. Use an image from the article for `cover`, or leave it out.

## Preview and publish

Use Node 24 and run `npm ci`, then `npm run dev`. Run `npm run build` for the static build. Push to `main` to publish. To simulate a project subpath locally, run `SITE_URL=https://zli213.github.io/ralphli-blog/ npm run build`.

Pages deployment uses the URL returned by `actions/configure-pages`. After changing the custom domain in Pages settings, rerun **Publish blog** to regenerate links and `rss.xml`. Verify HTTPS and the portfolio iframe before retiring the previous host.
