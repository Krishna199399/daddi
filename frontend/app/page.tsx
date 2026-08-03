import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ValuesSection } from '@/components/sections/ValuesSection';
import { GallerySection } from '@/components/sections/GallerySection';
import { CollectionsSection } from '@/components/sections/CollectionsSection';
import { VideosSection } from '@/components/sections/VideosSection';
import { ContactSection } from '@/components/sections/ContactSection';

// ISR — revalidate every 60 seconds
export const revalidate = 60;

async function getData() {
  const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

  async function safe<T>(url: string): Promise<T | undefined> {
    try {
      const res = await fetch(url, { next: { revalidate: 60 } });
      const json = await res.json();
      return json.success ? json.data : undefined;
    } catch {
      return undefined;
    }
  }

  const [banners, about, categories, gallery, contact] = await Promise.all([
    safe(`${API}/banners`),
    safe(`${API}/about`),
    safe(`${API}/categories`),
    safe(`${API}/gallery`),
    safe(`${API}/contact`),
  ]);

  return { banners, about, categories, gallery, contact };
}

export default async function HomePage() {
  const data = await getData();

  return (
    <>
      <Header />
      <main>
        <HeroSection banners={data.banners as any} />
        <AboutSection about={data.about as any} />
        <ValuesSection />
        <GallerySection gallery={data.gallery as any} />
        <CollectionsSection categories={data.categories as any} />
        <VideosSection />
        <ContactSection contact={data.contact as any} />
      </main>
      <Footer />
    </>
  );
}
