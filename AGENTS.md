# Contributor instructions for A Byte of Life

## Scope and publishing authority

- Read [README.md](README.md) before editing content or changing the publishing workflow.
- Treat this repository as public. A push to `main` triggers a production deployment, including documentation-only pushes.
- Start new writing in the ignored `drafts/` directory unless the owner explicitly requests publication. Keep draft images there too. Do not force-add ignored files.
- Do not publish a draft, delete a published post, change DNS or switch the custom domain without explicit approval for that action.
- Check `git status` before editing. Preserve unrelated work and stage only intended paths. Never commit secrets, local editor settings, private notes or generated build output.

## Editorial rules

- Keep the brand **A Byte of Life** and the existing logo. The interface and project documentation are in English. Articles may be in English or Chinese; preserve the author’s language and voice.
- Use [templates/post.md](templates/post.md) for new drafts. Replace example content and confirm the publication date. Use unique lowercase filenames with hyphens.
- Never invent personal experiences, quotes, results, dates or technical claims. Ask for missing source material rather than filling gaps with plausible details.
- Use only relevant, author-approved images from the article. Never add a decorative cover just to fill a layout. Omit `cover` if no suitable image exists. Preserve original screenshots and describe them accurately in alt text.
- Keep `title` and `date` in frontmatter. Use `tags`, `description` and `cover` only when appropriate. A future date and `draft: true` do not hide a post.
- Place `<!--more-->` on its own line after a meaningful opening section. Check that the featured excerpt includes the intended text, code and images without duplicating the cover.
- Preserve published filenames and URLs, especially `/1/`, `/2/`, `/3/` and `/about/`. Avoid changing dates or rewriting existing articles during design work.

## Design and implementation

- Keep Astro, TypeScript, Markdown, GitHub Actions and GitHub Pages as the default stack. Keep content in `src/content/posts/`, not hard-coded in components.
- Preserve the ivory, warm-black and slate-blue palette, legible typography, dark mode and mobile layouts.
- Keep the calendar at the top of the journal, with the selected month’s posts **below** it. Derive dates and post counts from real entries. Do not add placeholder activity.
- Preserve timeline and grid views, the extended lead excerpt, outlined tag badges, archive, search shortcuts, RSS, reading progress and code-copy controls.
- Reuse shared components such as `Tags.astro`. Build internal links with the configured base path. Do not hard-code the production hostname in components.

## Verification and handoff

1. Review the content diff and confirm every referenced image exists with matching capitalization. Check screenshots for sensitive information.
2. Run `npm run build` after site or content changes. Use Node 24 and `npm ci` for a clean dependency install. Test with the Pages subpath when changing URLs or assets.
3. For visual changes, check desktop and mobile layouts in both themes. For article changes, inspect the timeline, grid and full article. Verify images actually decode, not just that image elements exist.
4. Check `git diff --check` and review staged files. Never push unapproved content to test a deployment.
5. When publication is authorized, verify the GitHub Actions run for the pushed commit and check the live page. Distinguish local validation, a successful push and a successful deployment in your report.
6. Keep the README, template and these instructions in sync with actual behavior. Do not describe planned commands as available.
