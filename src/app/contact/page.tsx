import React, { Suspense } from 'react';
import { Metadata } from 'next';
import ContactForm from '@/components/contact/ContactForm';
import StudioInfo from '@/components/contact/StudioInfo';
import SectionHeader from '@/components/ui/SectionHeader';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import { generateSiteMetadata } from '@/lib/metadata';

export const metadata: Metadata = generateSiteMetadata({
  title: 'Book a Session',
  description: 'Connect with Venner Photo Studio to schedule a booking, consult on customized rates, or request studio availability.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <div className="pt-28 pb-24 bg-[#F9F7F4] text-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeader
          title="Begin Your Journey"
          subtitle="Contact Venner Studio"
          align="center"
          as="h1"
        />

        <p className="max-w-2xl mx-auto text-center text-neutral-600 font-sans text-sm md:text-base leading-relaxed -mt-6 mb-12">
          Ready to reserve your wedding dates, schedule a portrait session, or discuss a commercial shoot? Share your event details below and our Surat studio team will respond with tailored availability and package options.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start mt-12">
          {/* Left Column: Form with Suspense for useSearchParams */}
          <Suspense fallback={<LoadingSpinner size="md" className="py-24" />}>
            <ContactForm />
          </Suspense>

          {/* Right Column: HQ Address and Coordinates */}
          <StudioInfo />
        </div>

        {/* Booking Guide & FAQs */}
        <section className="mt-24 pt-16 border-t border-neutral-200/70">
          <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
            <span className="text-[#C9A86C] font-sans text-xs font-semibold tracking-[0.25em] uppercase block">
              Booking Information
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-light tracking-wide text-[#1A1A1A]">
              How Reservations &amp; Consultations Work
            </h2>
            <p className="text-neutral-600 font-sans text-sm md:text-base leading-relaxed">
              Every commission at Venner Photo Studio starts with a personal conversation so we can align on your timeline, visual style, and deliverables before confirming your date.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="bg-white border border-neutral-200/80 p-7 space-y-3">
              <h3 className="font-serif text-xl font-light text-[#1A1A1A]">
                When should I book my session?
              </h3>
              <p className="text-neutral-600 font-sans text-sm leading-relaxed">
                For weddings and multi-day celebrations, we recommend inquiring 4 to 8 months ahead. Indoor studio portraits, maternity, newborn, and product shoots can usually be scheduled 1 to 3 weeks in advance.
              </p>
            </div>
            <div className="bg-white border border-neutral-200/80 p-7 space-y-3">
              <h3 className="font-serif text-xl font-light text-[#1A1A1A]">
                Can we visit the studio first?
              </h3>
              <p className="text-neutral-600 font-sans text-sm leading-relaxed">
                Yes. You are welcome to visit our Katargam, Surat studio Monday through Saturday between 9:00 AM and 8:00 PM—or on Sundays by prior appointment—to review sample albums and discuss custom packages.
              </p>
            </div>
            <div className="bg-white border border-neutral-200/80 p-7 space-y-3">
              <h3 className="font-serif text-xl font-light text-[#1A1A1A]">
                What happens after I submit the form?
              </h3>
              <p className="text-neutral-600 font-sans text-sm leading-relaxed">
                Our studio coordinator reviews your date and service preferences and gets back to you within 24 hours via phone, WhatsApp, or email with availability and a clear quotation.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
