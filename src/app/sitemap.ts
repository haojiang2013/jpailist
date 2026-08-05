import { getTools } from '@/lib/data';
import { BLOG_POSTS } from '@/lib/blog-data';

const BASE = 'https://jpailist.com';

export default async function sitemap() {
  const entries: Array<{url:string;lastModified?:Date;changeFrequency?:string;priority?:number}> = [];

  // Static pages
  entries.push(
    {url:BASE,changeFrequency:'weekly',priority:1.0},
    {url:`${BASE}/ranking`,changeFrequency:'weekly',priority:0.7},
    {url:`${BASE}/blog`,changeFrequency:'weekly',priority:0.7},
    {url:`${BASE}/submit`,changeFrequency:'monthly',priority:0.6},
    {url:`${BASE}/privacy`,changeFrequency:'monthly',priority:0.5},
    {url:`${BASE}/tokushoho`,changeFrequency:'monthly',priority:0.5},
  );

  // Category pages
  const catSlugs = [
    'chat','transcription','image','writing','coding',
    'video','audio','translation','data','business',
    'design','search','model'
  ];
  catSlugs.forEach(slug => {
    entries.push({url:`${BASE}/category/${slug}`,changeFrequency:'weekly',priority:0.7});
  });

  // Tool pages — fetch from Supabase
  try {
    const tools = await getTools();
    tools.forEach(t => {
      if (t.id) entries.push({url:`${BASE}/tool/${t.id}`,changeFrequency:'weekly',priority:0.7});
    });
  } catch {
    console.warn('sitemap: Could not fetch tools from Supabase, skipping tool URLs');
  }

  // Blog posts
  BLOG_POSTS.forEach(p => {
    entries.push({url:`${BASE}/blog/${p.slug}`,changeFrequency:'monthly',priority:0.6});
  });

  return entries;
}
