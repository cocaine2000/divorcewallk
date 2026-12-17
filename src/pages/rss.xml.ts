import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = (await getCollection('blog')).sort(
    (a, b) => b.data.publishedDate.valueOf() - a.data.publishedDate.valueOf()
  );

  return rss({
    title: 'DivorceWalk — New Jersey Divorce & Family Law Updates',
    description:
      'Calm, neutral, source-linked New Jersey divorce explainers, court rule changes, and practical preparation guides.',
    site: context.site ?? 'https://divorcewalk.com',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.publishedDate,
      description: post.data.description,
      link: `/blog/${post.id}/`,
      categories: [post.data.stateCode, post.data.category],
    })),
    customData: `<language>en-us</language>`,
  });
}
