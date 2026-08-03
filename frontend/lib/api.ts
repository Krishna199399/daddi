const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

export type ApiResponse<T> = {
  success: boolean;
  data: T;
  message?: string;
};

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });
  const json = await res.json();
  if (!json.success) throw new Error(json.message || 'API error');
  return json.data as T;
}

// ─── Banners ────────────────────────────────────────────────────────────────
export const getBanners = () => apiFetch<Banner[]>('/banners');

// ─── Categories ─────────────────────────────────────────────────────────────
export const getCategories = () => apiFetch<Category[]>('/categories');

// ─── Collections ─────────────────────────────────────────────────────────────
export const getCollections = () => apiFetch<Collection[]>('/collections');

// ─── About ──────────────────────────────────────────────────────────────────
export const getAbout = () => apiFetch<About>('/about');

// ─── Team ───────────────────────────────────────────────────────────────────
export const getTeam = () => apiFetch<TeamMember[]>('/team');

// ─── Testimonials ────────────────────────────────────────────────────────────
export const getTestimonials = () => apiFetch<Testimonial[]>('/testimonials');

// ─── Stores ─────────────────────────────────────────────────────────────────
export const getStores = () => apiFetch<Store[]>('/stores');

// ─── Gallery ─────────────────────────────────────────────────────────────────
export const getGallery = () => apiFetch<GalleryItem[]>('/gallery');

// ─── Offers ─────────────────────────────────────────────────────────────────
export const getOffers = () => apiFetch<Offer[]>('/offers');

// ─── FAQs ────────────────────────────────────────────────────────────────────
export const getFAQs = () => apiFetch<FAQ[]>('/faqs');

// ─── Contact ─────────────────────────────────────────────────────────────────
export const getContact = () => apiFetch<Contact>('/contact');

// ─── Social ──────────────────────────────────────────────────────────────────
export const getSocial = () => apiFetch<Social[]>('/social');

// ─── Sections ────────────────────────────────────────────────────────────────
export const getSections = () => apiFetch<Section[]>('/sections');

// ─── Settings ────────────────────────────────────────────────────────────────
export const getSettings = () => apiFetch<Setting[]>('/settings');

// ─── SEO ─────────────────────────────────────────────────────────────────────
export const getSEO = (slug: string) => apiFetch<SEO>(`/seo?pageSlug=${slug}`);

// ─── Blogs ───────────────────────────────────────────────────────────────────
export const getBlogs = () => apiFetch<Blog[]>('/blogs');
export const getBlogBySlug = (slug: string) => apiFetch<Blog>(`/blogs/${slug}`);

// ─── Types ───────────────────────────────────────────────────────────────────
export interface Banner {
  _id: string;
  title: string;
  subtitle: string;
  image: string;
  ctaText: string;
  ctaLink: string;
  order: number;
  active: boolean;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
  order: number;
  active: boolean;
}

export interface Collection {
  _id: string;
  name: string;
  slug: string;
  thumbnail: string;
  description: string;
  featured: boolean;
  order: number;
}

export interface About {
  _id: string;
  tagline: string;
  storyHtml: string;
  stats: { label: string; value: string }[];
  teamPhotos: { url: string; caption: string }[];
}

export interface TeamMember {
  _id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  order: number;
}

export interface Testimonial {
  _id: string;
  name: string;
  location: string;
  quote: string;
  rating: number;
  image: string;
}

export interface Store {
  _id: string;
  name: string;
  address: string;
  phone: string[];
  mapEmbed: string;
  hours: { day: string; hours: string }[];
}

export interface GalleryItem {
  _id: string;
  image: string;
  caption: string;
  category: string;
  order: number;
}

export interface Offer {
  _id: string;
  title: string;
  description: string;
  image: string;
  validUntil: string | null;
}

export interface FAQ {
  _id: string;
  question: string;
  answer: string;
  order: number;
}

export interface Contact {
  _id: string;
  phones: string[];
  emails: string[];
  address: string;
  whatsapp: string;
  whatsappMessage: string;
}

export interface Social {
  _id: string;
  platform: string;
  url: string;
  icon: string;
  active: boolean;
}

export interface Section {
  _id: string;
  slug: string;
  label: string;
  enabled: boolean;
  order: number;
}

export interface Setting {
  _id: string;
  key: string;
  value: string;
}

export interface SEO {
  _id: string;
  pageSlug: string;
  metaTitle: string;
  metaDesc: string;
  keywords: string[];
  ogImage: string;
}

export interface Blog {
  _id: string;
  title: string;
  slug: string;
  contentHtml: string;
  excerpt: string;
  thumbnail: string;
  author: string;
  tags: string[];
  publishedAt: string;
}

// Admin API (requires token)
export const adminFetch = <T>(path: string, token: string, options?: RequestInit) =>
  apiFetch<T>(path + (path.includes('?') ? '&' : '?') + 'admin=true', {
    ...options,
    headers: {
      ...options?.headers,
      Authorization: `Bearer ${token}`,
    },
  });
