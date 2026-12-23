import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import TeamGrid from '@/components/team/TeamGrid';
import SectionHeader from '@/components/ui/SectionHeader';
import { generateSiteMetadata } from '@/lib/metadata';
import { getTeamMembers } from '@/lib/sanity.queries';

export const revalidate = 0; // Fresh dynamic fetch on every request so admin updates show immediately

export const metadata: Metadata = generateSiteMetadata({
  title: 'Our Creative Team',
  description: 'Meet the award-winning professional photographers, creative directors, and retouchers of Venner Photo Studio.',
  path: '/team',
});

export default async function TeamPage() {
  const team = await getTeamMembers();

  return (
    <div className="pt-28 pb-24 bg-[#F9F7F4] text-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeader
          title="Master Artisans"
          subtitle="Meet Our Team"
          align="center"
          as="h1"
        />

        <p className="max-w-2xl mx-auto text-center text-neutral-600 font-sans text-sm md:text-base leading-relaxed -mt-6 mb-12">
          Behind every photograph and film at Venner Photo Studio is a dedicated collective of lead photographers, cinematographers, lighting directors, and fine-art retouchers based in Surat.
        </p>

        {/* Dynamic grid of team member profile profiles */}
        <TeamGrid team={team} />

        {/* Studio Philosophy & Collective Craft */}
        <section className="mt-24 pt-16 border-t border-neutral-200/70">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-[#C9A86C] font-sans text-xs font-semibold tracking-[0.25em] uppercase block">
                Our Studio Collective
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-light tracking-wide text-[#1A1A1A]">
                Collaborative Craft From Consultation to Final Print
              </h2>
              <p className="text-neutral-600 font-sans text-sm md:text-base leading-relaxed">
                Great photography requires more than technical mastery—it requires calm presence and genuine empathy. Whether directing a nervous couple before their sangeet or soothing a newborn in our Katargam studio, our team creates an atmosphere where you feel completely at ease.
              </p>
              <p className="text-neutral-600 font-sans text-sm md:text-base leading-relaxed">
                Because our photographers, filmmakers, and post-production editors work under one roof, every project maintains unified lighting, pacing, and color harmony from the first shutter click to the final heirloom album.
              </p>
              <div className="pt-2 flex flex-wrap gap-6">
                <Link
                  href="/portfolio"
                  className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#1A1A1A] hover:text-[#C9A86C] transition-colors border-b border-[#C9A86C] pb-1"
                >
                  Explore Our Work →
                </Link>
                <Link
                  href="/contact"
                  className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#1A1A1A] hover:text-[#C9A86C] transition-colors border-b border-[#C9A86C] pb-1"
                >
                  Meet Us at the Studio →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white border border-neutral-200/80 p-6 space-y-2">
                <h3 className="font-serif text-lg text-[#1A1A1A]">Creative Direction</h3>
                <p className="text-neutral-600 font-sans text-sm leading-relaxed">
                  Mood-board planning, wardrobe guidance, and timeline coordination tailored to your celebration or brand.
                </p>
              </div>
              <div className="bg-white border border-neutral-200/80 p-6 space-y-2">
                <h3 className="font-serif text-lg text-[#1A1A1A]">Candid &amp; Editorial Leads</h3>
                <p className="text-neutral-600 font-sans text-sm leading-relaxed">
                  Specialized wedding, portrait, and commercial photographers trained in both natural light and studio strobes.
                </p>
              </div>
              <div className="bg-white border border-neutral-200/80 p-6 space-y-2">
                <h3 className="font-serif text-lg text-[#1A1A1A]">Cinema &amp; Motion Crew</h3>
                <p className="text-neutral-600 font-sans text-sm leading-relaxed">
                  Dedicated filmmakers capturing stabilized 4K motion, crisp audio, and cohesive story arcs.
                </p>
              </div>
              <div className="bg-white border border-neutral-200/80 p-6 space-y-2">
                <h3 className="font-serif text-lg text-[#1A1A1A]">In-House Retouching</h3>
                <p className="text-neutral-600 font-sans text-sm leading-relaxed">
                  Meticulous color calibration, natural skin retouching, and bespoke album layout design.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
