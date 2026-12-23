export interface VennerArticleSummary {
  id: string;
  slug: string;
  url: string;
  title: string;
  excerpt: string;
  category?: string;
  tags?: string[];
  featuredImage?: {
    url: string;
    alt: string;
  } | null;
  readingTimeMinutes?: number;
  publishedAt: string;
  updatedAt: string;
}

export interface VennerArticlesResponse {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  articles: VennerArticleSummary[];
}

export interface VennerArticleDetail {
  id: string;
  slug: string;
  url: string;
  status: string;
  title: string;
  excerpt: string;
  seo?: {
    title?: string;
    description?: string;
    focusKeyword?: string;
  };
  category?: string;
  tags?: string[];
  featuredImage?: {
    url: string;
    alt: string;
  } | null;
  author?: string | { name?: string; jobTitle?: string; bio?: string; url?: string } | null;
  readingTimeMinutes?: number;
  publishedAt: string;
  updatedAt: string;
  faq?: Array<{ question: string; answer: string }>;
  contentHtml: string;
  contentMarkdown?: string;
}

function getBaseUrl(): string {
  return process.env.VENNER_API_URL || 'https://seo.vennerwp.com/api/public/v1';
}

function getHeaders(): HeadersInit {
  return {
    Authorization: `Bearer ${process.env.VENNER_API_KEY || ''}`,
    'Content-Type': 'application/json',
  };
}

export async function getArticles(page = 1, limit = 20): Promise<VennerArticlesResponse> {
  const base = getBaseUrl();
  const apiKey = process.env.VENNER_API_KEY;

  if (!apiKey) {
    console.warn('VENNER_API_KEY is not defined in environment');
    return { page: 1, limit, total: 0, totalPages: 0, articles: [] };
  }

  try {
    const res = await fetch(`${base}/articles?page=${page}&limit=${limit}`, {
      headers: getHeaders(),
      next: { revalidate: 60, tags: ['venner'] },
    });

    if (!res.ok) {
      console.error(`Failed to fetch articles from Venner SEO: ${res.status} ${res.statusText}`);
      return { page: 1, limit, total: 0, totalPages: 0, articles: [] };
    }

    return await res.json();
  } catch (error) {
    console.error('Error in getArticles:', error);
    return { page: 1, limit, total: 0, totalPages: 0, articles: [] };
  }
}

export async function getArticle(slug: string): Promise<VennerArticleDetail | null> {
  const base = getBaseUrl();
  const apiKey = process.env.VENNER_API_KEY;

  if (!apiKey || !slug) {
    return null;
  }

  try {
    const res = await fetch(`${base}/articles/${encodeURIComponent(slug)}`, {
      headers: getHeaders(),
      next: { revalidate: 60, tags: ['venner'] },
    });

    if (!res.ok) {
      console.error(`Failed to fetch article '${slug}' from Venner SEO: ${res.status} ${res.statusText}`);
      return null;
    }

    const data = await res.json();
    const article = data?.article || data?.data || data;
    if (!article || !article.slug) {
      return null;
    }
    return article;
  } catch (error) {
    console.error(`Error in getArticle for slug '${slug}':`, error);
    return null;
  }
}
