import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import ReelsGrid from '@/components/reels/ReelsGrid';
import SectionHeader from '@/components/ui/SectionHeader';
import { generateSiteMetadata } from '@/lib/metadata';
import { getReels } from '@/lib/db';

export const revalidate = 0; // Fresh dynamic fetch on every request so admin updates show immediately

export const metadata: Metadata = generateSiteMetadata({
  title: 'Cinematic Video Reels',
  description: 'View premium video reels, high-fashion motion edits, and wedding cinema created by Venner Photo Studio.',
  path: '/reels',
});

export default async function ReelsPage() {
  const rawReels = await getReels();
  const reels = rawReels.map((r: any) => ({
    ...r,
    _id: r.id || r._id,
    videoUrl: r.video_url || r.videoUrl,
    thumbnailImage: r.thumbnail_url || r.thumbnailImage,
    isFeatured: r.is_featured !== undefined ? r.is_featured : r.isFeatured,
  }));

  return (
    <div className="pt-28 pb-24 bg-[#F9F7F4] text-[#1A1A1A] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeader
          title="Cinematic Motion"
          subtitle="Video Reels"
          align="center"
          as="h1"
        />

        <p className="max-w-2xl mx-auto text-center text-neutral-600 font-sans text-sm md:text-base leading-relaxed -mt-6 mb-12">
          Experience our wedding cinema, pre-wedding short films, and high-fashion motion reels. Produced in 4K with stabilized movement, bespoke sound design, and film-inspired color grading.
        </p>

        {/* Video reels grid with modal players */}
        <ReelsGrid reels={reels} />

        {/* Motion Production Details */}
        <section className="mt-24 pt-16 border-t border-neutral-200/70">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-[#C9A86C] font-sans text-xs font-semibold tracking-[0.25em] uppercase block">
                Film &amp; Motion Craft
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-light tracking-wide text-[#1A1A1A]">
                Storytelling Designed to Be Felt Again
              </h2>
              <p className="text-neutral-600 font-sans text-sm md:text-base leading-relaxed">
                Great wedding and commercial films go beyond pretty slow-motion clips. Our cinematography team captures natural vows, ambient laughter, and rhythmic movement—weaving them together with licensed music and clean narrative pacing.
              </p>
              <p className="text-neutral-600 font-sans text-sm md:text-base leading-relaxed">
                Every reel and feature film is edited and color-graded in-house at Venner Photo Studio in Surat to match the visual warmth and timeless aesthetic of our still photography.
              </p>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#1A1A1A] hover:text-[#C9A86C] transition-colors border-b border-[#C9A86C] pb-1"
                >
                  Inquire About Film Packages →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white border border-neutral-200/80 p-6 space-y-2">
                <h3 className="font-serif text-lg text-[#1A1A1A]">4K Cinema &amp; Aerial</h3>
                <p className="text-neutral-600 font-sans text-sm leading-relaxed">
                  Full-frame mirrorless cinema rigs, gimbal stabilization, and licensed drone coverage where permitted.
                </p>
              </div>
              <div className="bg-white border border-neutral-200/80 p-6 space-y-2">
                <h3 className="font-serif text-lg text-[#1A1A1A]">Teasers &amp; Feature Films</h3>
                <p className="text-neutral-600 font-sans text-sm leading-relaxed">
                  Receive both vertical social-ready highlight reels and long-form documentary wedding films.
                </p>
              </div>
              <div className="bg-white border border-neutral-200/80 p-6 space-y-2">
                <h3 className="font-serif text-lg text-[#1A1A1A]">Bespoke Color Grading</h3>
                <p className="text-neutral-600 font-sans text-sm leading-relaxed">
                  Consistent, filmic color profiles crafted to preserve rich bridal attire and natural skin tones.
                </p>
              </div>
              <div className="bg-white border border-neutral-200/80 p-6 space-y-2">
                <h3 className="font-serif text-lg text-[#1A1A1A]">Brand &amp; Fashion Reels</h3>
                <p className="text-neutral-600 font-sans text-sm leading-relaxed">
                  Dynamic campaign reels for apparel labels, jewelry designers, and corporate launches.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
