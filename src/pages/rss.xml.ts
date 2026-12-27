import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { title, description, posts, base } from '../blog';

export async function GET({ site }: APIContext) {
  return rss({ title, description, site: new URL(base, site),
    items: (await posts()).map(({ id, data }) => ({
      title: data.title, description: data.description, pubDate: data.date, categories: data.tags, link: `${base}${id}/`,
    })),
  });
}
