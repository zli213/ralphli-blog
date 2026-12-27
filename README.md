# A Byte of Life · Ralph Li

Ralph Li’s personal blog about technology and everyday life. Posts live in this repository as Markdown. A push to `main` triggers GitHub Actions, which builds the site with Astro and publishes it to GitHub Pages. No Notion account or API token is required.

[Journal](https://zli213.github.io/ralphli-blog/) · [Archive](https://zli213.github.io/ralphli-blog/archive/) · [RSS](https://zli213.github.io/ralphli-blog/rss.xml) · [Deployment status](https://github.com/zli213/ralphli-blog/actions/workflows/pages.yml) · [Post template](templates/post.md) · [AI contributor guide](AGENTS.md)

## Publish a post from GitHub

1. Copy the **raw Markdown** from [the template](https://github.com/zli213/ralphli-blog/raw/main/templates/post.md).
2. If the post uses images, upload them to [the images folder](src/content/posts/images/) first. These files will be public.
3. [Create a file in the posts directory](https://github.com/zli213/ralphli-blog/new/main/src/content/posts). Give it a name such as `my-first-post.md`.
4. Paste the template, replace the example text and date, and check all image paths. GitHub’s Preview tab shows Markdown, not the final Astro layout.
5. Select **Commit changes**. Commit to `main` when ready, or merge a pull request into `main` later.
6. Check the latest [Publish blog run](https://github.com/zli213/ralphli-blog/actions/workflows/pages.yml). After it succeeds, open the [journal](https://zli213.github.io/ralphli-blog/) and check the new post.

**This repository is public.** Branches and pull requests are public too. Keep private drafts and unpublished images outside Git. Neither `draft: true` nor a future date prevents publication.

## Where files belong

| Path | Purpose |
| --- | --- |
| `drafts/` | Local, Git-ignored drafts. Create this directory yourself. |
| [templates/post.md](templates/post.md) | Copy this file to start a post. The template itself is not published. |
| [src/content/posts/](src/content/posts/) | Published posts. Only `.md` files directly in this directory are loaded. |
| [src/content/posts/images/](src/content/posts/images/) | Post images. Subfolders are fine here. |
| [src/content/about.md](src/content/about.md) | About page. |
| [src/content.config.ts](src/content.config.ts) | Post schema and file discovery. |
| [src/pages/](src/pages/) | Routes, including the journal, articles, archive and RSS feed. |
| [src/components/](src/components/) | Calendar, search, tags and the lead excerpt. |
| [src/style.css](src/style.css) | Shared typography, colors and layout. |
| [.github/workflows/pages.yml](.github/workflows/pages.yml) | Build and deployment workflow. |

## Write in Markdown

Use a short, unique, lowercase filename with hyphens. `my-first-post.md` becomes `/my-first-post/` under the site’s base URL. Avoid reserved routes such as `about` and `archive`. Keep existing filenames, especially `1.md`, `2.md` and `3.md`, to preserve incoming links.

The smallest useful post looks like this:

```md
---
title: "A note on local development"
date: "2026-06-24"
---

Start writing here. The site already displays the title.
```

### Frontmatter

| Field | Required | How to use it |
| --- | --- | --- |
| `title` | Yes | Quote the title, especially if it contains a colon. |
| `date` | Yes | Use `"YYYY-MM-DD"`. This controls ordering, the calendar, the archive and RSS. It is not a publication schedule. |
| `tags` | No | A list such as `["Engineering", "Life"]`. Each tag gets its own badge. |
| `description` | No | A short, accurate summary for post listings and RSS. |
| `cover` | No | A local image path such as `./images/my-first-post/setup.png`. Use an image from the post or omit this field. |

### Lead excerpt

The newest post gets a longer preview in the timeline. Put `<!--more-->` on its own line between paragraphs, after a complete idea or example. The homepage shows everything before the marker; the article page shows the full post. Without the marker, the preview uses the first four top-level HTML blocks. A long list can count as a single block.

The [grid view](https://zli213.github.io/ralphli-blog/?view=grid) uses the description and optional cover. Check both layouts after publishing.

### Images and code

Keep images for a post together, for example `src/content/posts/images/my-first-post/setup.png`. Reference them relative to the published Markdown file:

```md
![Local development server running in a terminal](./images/my-first-post/setup.png)
```

Match filename capitalization exactly. Avoid absolute paths from your computer and temporary image URLs. Check screenshots for credentials and personal information. Astro optimizes local images at build time. Use fenced code blocks with a language identifier such as `ts`, `bash` or `python` for syntax highlighting.

## Write locally with VS Code or another editor

Use Node.js 24 and npm, matching the deployment workflow. If you do not already have a checkout:

```bash
git clone https://github.com/zli213/ralphli-blog.git
cd ralphli-blog
npm ci
```

From the repository root, start a draft:

```bash
git switch main
git pull --ff-only
mkdir -p drafts
cp -n templates/post.md drafts/my-first-post.md
```

Open the folder in VS Code with **File → Open Folder** or `code .`. Edit the draft and replace the example frontmatter. The site does not load `drafts/`. When you want to preview the article, copy it into the posts directory and place the chosen images under `src/content/posts/images/`.

```bash
cp -n drafts/my-first-post.md src/content/posts/my-first-post.md
npm run dev
```

Open the URL printed by Astro, normally `http://localhost:4321/`. **Edit the copy in `src/content/posts/` from this point on.** The two copies do not sync. Local previews are not public until you push. Stop the server with `Ctrl+C`.

### Optional: Obsidian

Open `src/content/posts/` as a vault for editing publishable articles. Keep private notes in a separate vault. Under **Files and links**, disable Wikilinks, choose relative paths, set the attachment folder to `images`, and enable automatic link updates. Use standard Markdown image links, not `![[image.png]]`.

Before opening the vault, exclude its local settings from this checkout:

```bash
echo '/src/content/posts/.obsidian/' >> .git/info/exclude
```

Do not rename published files just to change their display titles. Obsidian can update local links but cannot update external bookmarks.

## Check and publish from the terminal

Run the build, then stage only the post and images you intend to publish. Replace the example paths with your own.

```bash
npm run build
git add -- src/content/posts/my-first-post.md
# Only if this post has images:
# git add -- src/content/posts/images/my-first-post/
git status --short
git diff --cached --stat
git diff --cached -- '*.md'
```

If the build passes and the staged files are correct:

```bash
git commit -m "Publish: My first post"
git push origin main
```

Check [GitHub Actions](https://github.com/zli213/ralphli-blog/actions/workflows/pages.yml). A successful push is not the same as a successful deployment. Verify the live URL, images, tags and excerpt. If you pushed `my-first-post.md`, its current URL is `https://zli213.github.io/ralphli-blog/my-first-post/`.

### Update or remove a post

- **Update:** Edit the existing file, keep its filename, and repeat the build, stage, commit and push steps. Keep the original date unless you intend to change its position in the journal.
- **Remove:** Use `git rm -- src/content/posts/my-first-post.md`, then build, review, commit and push. Check for links to the removed page first. Delete images only if no other post references them.
- **Privacy:** Removing a file from the current site does not erase it from Git history. If a secret was published, revoke or rotate it immediately.

## What updates automatically

Astro sorts posts newest first. The calendar opens on the latest month with posts and skips empty months. The archive groups posts by year. Search uses titles, dates, tags, descriptions and article text. Press `⌘K`, `Ctrl+K` or `/` to search, use the arrow keys to navigate, and press `Enter` to open a result or `Esc` to close.

The build also updates RSS, reading-time estimates, image assets and syntax highlighting. Article pages include reading progress and code-copy controls. The display theme and layout preference are stored in the reader’s browser.

## Deployment and troubleshooting

The [Pages workflow](.github/workflows/pages.yml) runs `npm ci` and `npm run build`, then deploys `dist/`. Do not commit generated files. To test the GitHub Pages subpath locally:

```bash
SITE_URL=https://zli213.github.io/ralphli-blog/ npm run build
SITE_URL=https://zli213.github.io/ralphli-blog/ npm run preview
```

| Symptom | What to check |
| --- | --- |
| Post missing | Confirm it is a top-level `.md` file in `src/content/posts/`, pushed to `main`. Check its date and the latest workflow run. |
| Build fails | Open the failed step in Actions. Check frontmatter delimiters, quotes, required fields and local image paths. Reproduce with `npm ci` and `npm run build`. |
| Image missing | Check the exact filename, path and capitalization. Confirm the image was committed. Open its URL directly and check the browser’s Network tab. |
| Unexpected preview | Check which post has the newest date and where `<!--more-->` appears. The grid uses a summary instead. |
| Old version still visible | Verify that the deployed commit matches your push, then reload without cache. |
| Broken links after deployment | Check the Pages base URL and reproduce with `SITE_URL` as shown above. |

### Custom domain

The workflow reads the site URL from `actions/configure-pages`. To switch domains, first verify ownership and record the old DNS settings. Configure the custom domain in GitHub Pages and update DNS with the domain provider. For a `www` subdomain, the CNAME target is `zli213.github.io`, not a repository path. Rerun **Publish blog** after the URL changes. Verify HTTPS, article links, images, RSS and the portfolio iframe before retiring the previous host.

## Possible future improvements

Draft previews, scheduled publication and commands for creating or publishing posts are ideas, not current features. Until implemented, use the workflow above.
