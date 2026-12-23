import React from 'react';
import type { Metadata } from 'next';
import { getBlogs, getSeoSettings } from '@/lib/db';
import { getArticles, type VennerArticleSummary } from '@/lib/venner';
import BlogListClient from '@/components/blog/BlogListClient';
import type { BlogPost } from '@/types';

export const revalidate = 60; // Revalidate every minute

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSeoSettings().catch(() => null);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://vennerphoto.com';

  return {
    title: 'Journal & Stories | Venner Photo Studio',
    description:
      seo?.meta_description ||
      'Explore wedding guides, pre-wedding shoot inspiration, studio lighting tips, and photography stories from Venner Photo Studio in Surat.',
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: `${siteUrl}/blog`,
    },
    openGraph: {
      title: 'Journal & Stories | Venner Photo Studio',
      description:
        'Explore wedding guides, pre-wedding shoot inspiration, studio lighting tips, and photography stories from Venner Photo Studio in Surat.',
      url: `${siteUrl}/blog`,
      siteName: 'Venner Photo Studio',
      type: 'website',
      images: [
        {
          url: '/logo.png',
          width: 1200,
          height: 630,
          alt: 'Venner Photo Studio Journal',
        },
      ],
    },
  };
}

function mapVennerToBlogPost(a: VennerArticleSummary): BlogPost {
  const imageUrl =
    a.featuredImage?.url ||
    (a as any).featured_image_url ||
    (a as any).featured_image ||
    (a as any).image ||
    '/uploads/1788853159647_VAPW4871.jpg';

  return {
    id: a.id,
    title: a.title,
    slug: a.slug,
    excerpt: a.excerpt,
    content: '',
    featured_image_url: imageUrl,
    category: a.category || 'Guides',
    author: 'Venner Photo Studio',
    is_published: true,
    published_at: a.publishedAt,
    views: 0,
    reading_time: a.readingTimeMinutes ? `${a.readingTimeMinutes} min read` : '5 min read',
    created_at: a.publishedAt,
    updated_at: a.updatedAt,
    seo_keywords: a.tags ? a.tags.join(', ') : '',
  };
}

export default async function BlogPage() {
  const [dbBlogs, vennerData] = await Promise.all([
    getBlogs(true).catch(() => []),
    getArticles(1, 50).catch(() => ({ articles: [] })),
  ]);

  const vennerBlogs: BlogPost[] = (vennerData?.articles || []).map(mapVennerToBlogPost);

  // Deduplicate by slug, giving priority to Venner SEO articles
  const existingSlugs = new Set<string>();
  const combined: BlogPost[] = [];

  for (const v of vennerBlogs) {
    if (!existingSlugs.has(v.slug)) {
      existingSlugs.add(v.slug);
      combined.push(v);
    }
  }

  for (const b of dbBlogs) {
    if (!existingSlugs.has(b.slug)) {
      existingSlugs.add(b.slug);
      combined.push(b);
    }
  }

  // Sort newest first
  combined.sort((a, b) => {
    const timeA = new Date(a.published_at || a.created_at || 0).getTime();
    const timeB = new Date(b.published_at || b.created_at || 0).getTime();
    return timeB - timeA;
  });

  return (
    <div className="min-h-screen bg-[#F9F7F4] pt-28 pb-16">
      {/* Editorial Header */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 pt-8 pb-4 text-center">
        <span className="text-[11px] font-sans uppercase tracking-[0.3em] text-[#C9A86C] font-semibold block mb-3">
          The Studio Journal
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-[#1A1A1A] tracking-wide max-w-3xl mx-auto leading-tight">
          Stories, Inspiration & Cinematic Perspectives
        </h1>
        <p className="text-neutral-500 text-sm max-w-xl mx-auto mt-4 font-light leading-relaxed">
          Curated guides on wedding timelines, pre-wedding shoot locations in Surat, editorial studio lighting, and fine-art photography insights.
        </p>
      </div>

      {/* Main Blog List and Interactive Filters */}
      <BlogListClient initialBlogs={combined} />
    </div>
  );
}
