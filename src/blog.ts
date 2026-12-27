import { getCollection } from 'astro:content';

export const title = 'A Byte of Life';
export const description = 'Exploring the intersection of technology and everyday life.';
export const base = import.meta.env.BASE_URL.replace(/\/$/, '') + '/';
export async function posts() {
  return (await getCollection('posts')).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
export const stamp = (date: Date) => date.toISOString().slice(0, 10);
