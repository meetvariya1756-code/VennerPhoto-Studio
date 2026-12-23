import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import PortfolioGrid from '@/components/portfolio/PortfolioGrid';
import SectionHeader from '@/components/ui/SectionHeader';
import { generateSiteMetadata } from '@/lib/metadata';
import { getPortfolioPhotos } from '@/lib/db';

export const revalidate = 0; // Fresh dynamic fetch on every request so admin updates show immediately

export const metadata: Metadata = generateSiteMetadata({
  title: 'Fine-Art Portfolio',
  description: 'Explore the complete photographic collections of Venner Photo Studio, including wedding, portrait, studio, and product categories.',
  path: '/portfolio',
});

export default async function PortfolioPage() {
  const rawPhotos = await getPortfolioPhotos();
  
  // Normalize Supabase format to Sanity components expectation
  const photos = rawPhotos.map((photo: any) => ({
    ...photo,
    _id: photo.id || photo._id,
    image: photo.image_url || photo.image,
    altText: photo.alt_text || photo.altText,
  }));

  return (
    <div className="pt-28 pb-24 bg-[#F9F7F4] text-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeader
          title="Fine-Art Portfolio"
          subtitle="Curated Collections"
          align="center"
          as="h1"
        />

        <p className="max-w-2xl mx-auto text-center text-neutral-600 font-sans text-sm md:text-base leading-relaxed -mt-6 mb-12">
          Explore selected works from Venner Photo Studio in Surat—spanning candid wedding storytelling, golden-hour pre-wedding portraits, maternity and newborn sessions, and commercial product imagery crafted with natural color and editorial lighting.
        </p>

        {/* Dynamic filters and masonry grid and lightboxes */}
        <PortfolioGrid photos={photos as any} />

        {/* Editorial Craft & Portfolio Guide */}
        <section className="mt-24 pt-16 border-t border-neutral-200/70">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-[#C9A86C] font-sans text-xs font-semibold tracking-[0.25em] uppercase block">
                Our Visual Signature
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-light tracking-wide text-[#1A1A1A]">
                Every Frame Balanced Between Light &amp; Emotion
              </h2>
              <p className="text-neutral-600 font-sans text-sm md:text-base leading-relaxed">
                Whether photographing an intimate bridal portrait in Katargam or styling a multi-SKU product campaign in our indoor studio, our approach remains consistent: intentional composition, faithful skin tones, and unhurried direction that lets real personality shine.
              </p>
              <p className="text-neutral-600 font-sans text-sm md:text-base leading-relaxed">
                Each collection in our portfolio represents a real client commission. Every photograph undergoes individual color calibration and fine-art retouching in-house before delivery in high-resolution digital and archival print formats.
              </p>
              <div className="pt-2 flex flex-wrap gap-6">
                <Link
                  href="/services"
                  className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#1A1A1A] hover:text-[#C9A86C] transition-colors border-b border-[#C9A86C] pb-1"
                >
                  View All Services →
                </Link>
                <Link
                  href="/contact"
                  className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#1A1A1A] hover:text-[#C9A86C] transition-colors border-b border-[#C9A86C] pb-1"
                >
                  Book a Session →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white border border-neutral-200/80 p-6 space-y-2">
                <h3 className="font-serif text-lg text-[#1A1A1A]">Weddings &amp; Pre-Weddings</h3>
                <p className="text-neutral-600 font-sans text-sm leading-relaxed">
                  Documentary rituals, emotional candids, and editorial couple portraits across Surat, Gujarat, and destination venues.
                </p>
              </div>
              <div className="bg-white border border-neutral-200/80 p-6 space-y-2">
                <h3 className="font-serif text-lg text-[#1A1A1A]">Maternity, Newborn &amp; Kids</h3>
                <p className="text-neutral-600 font-sans text-sm leading-relaxed">
                  Gentle, baby-led studio sessions with sanitized wraps, soft lighting, and warm family storytelling.
                </p>
              </div>
              <div className="bg-white border border-neutral-200/80 p-6 space-y-2">
                <h3 className="font-serif text-lg text-[#1A1A1A]">Studio &amp; Fashion Portraits</h3>
                <p className="text-neutral-600 font-sans text-sm leading-relaxed">
                  Sculpted strobe lighting, custom backdrops, and guided posing for modeling portfolios and executive headshots.
                </p>
              </div>
              <div className="bg-white border border-neutral-200/80 p-6 space-y-2">
                <h3 className="font-serif text-lg text-[#1A1A1A]">Commercial &amp; Product</h3>
                <p className="text-neutral-600 font-sans text-sm leading-relaxed">
                  Precision tabletop lighting and color-accurate imagery for jewelry, apparel, and D2C brand campaigns.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
