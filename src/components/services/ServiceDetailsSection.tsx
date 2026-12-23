import React from 'react';
import Link from 'next/link';
import { Camera, Sparkles, Clock, CheckCircle2 } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

interface ServiceEditorialContent {
  overview: string;
  idealFor: string;
  approach: string;
  deliverables: string[];
  faqs: { question: string; answer: string }[];
}

const SERVICE_EDITORIAL_MAP: Record<string, ServiceEditorialContent> = {
  'wedding-photography': {
    overview:
      'Your wedding is a once-in-a-lifetime celebration of heritage, emotion, and quiet intimacy. At Venner Photo Studio in Surat, our wedding photography blends unobtrusive candid storytelling with timeless editorial portraiture—preserving every ritual, tear, and joyful embrace with museum-grade clarity.',
    idealFor:
      'Couples seeking full-day or multi-day wedding coverage across Surat, Gujarat, and destination venues who value natural emotion, true-to-life skin tones, and heirloom-quality imagery.',
    approach:
      'From pre-wedding timeline planning to lighting coordination at sangeet, haldi, and pheras, our lead photographers and lighting specialists work seamlessly alongside your family and planners so you can stay present in every moment.',
    deliverables: [
      'Pre-wedding timeline and lighting consultation',
      'Multi-camera candid and traditional coverage options',
      'Color-calibrated, hand-retouched high-resolution gallery',
      'Private online gallery sharing and heirloom album design',
    ],
    faqs: [
      {
        question: 'How far in advance should we book wedding photography?',
        answer:
          'We recommend reserving your wedding dates 4 to 8 months in advance, especially for peak winter and festive wedding seasons in Gujarat.',
      },
      {
        question: 'Do you cover destination weddings outside Surat?',
        answer:
          'Yes. While our boutique studio is based in Katargam, Surat, our team regularly travels across India for destination weddings and multi-day celebrations.',
      },
      {
        question: 'When will we receive our edited wedding photographs?',
        answer:
          'A curated sneak-peek set is shared within 7 days, and the complete hand-retouched wedding gallery is delivered within 4 to 6 weeks.',
      },
    ],
  },
  'engagement-photography': {
    overview:
      'An engagement marks the beginning of your shared chapter. Our engagement photography sessions capture the excitement, warmth, and effortless chemistry between you and your partner—whether during an intimate ring ceremony or a golden-hour portrait session.',
    idealFor:
      'Newly engaged couples looking for refined ring ceremony coverage or celebratory portraits for save-the-date announcements and family keepsakes.',
    approach:
      'We guide you with gentle, natural direction so you never feel stiff in front of the camera, balancing candid laughter with classic, frame-worthy portraits.',
    deliverables: [
      'Ceremony coverage plus dedicated couple portrait session',
      'Detail shots of rings, florals, and heirloom attire',
      'Consistent editorial color grading and skin retouching',
      'Print-ready digital files for invitations and framing',
    ],
    faqs: [
      {
        question: 'Can we combine ceremony coverage with a couple portrait session?',
        answer:
          'Yes, we set aside 30 to 45 minutes before or after the ceremony for relaxed couple and family portraits in optimal light.',
      },
      {
        question: 'How many edited images are delivered?',
        answer:
          'Depending on the event duration, engagement collections typically include 120 to 300+ fully curated and color-graded photographs.',
      },
      {
        question: 'Do you help with posing and styling guidance?',
        answer:
          'Absolutely. Our photographers provide relaxed, natural prompts and advise on color palettes that photograph beautifully.',
      },
    ],
  },
  'pre-wedding-photoshoot': {
    overview:
      'Designed as a visual love letter before your wedding day, our pre-wedding photoshoots pair scenic architecture, dramatic studio lighting, and bespoke storytelling. Every frame is crafted to reflect your personalities as a couple.',
    idealFor:
      'Couples who want cinematic, editorial portraits for wedding invitations, reception displays, and lifelong keepsakes.',
    approach:
      'We plan locations, golden-hour timing, outfit transitions, and mood boards in advance so the shoot feels effortless, romantic, and unhurried.',
    deliverables: [
      'Concept mood board and location scouting assistance',
      'Multiple outfit and lighting setups',
      'Signature fine-art retouching on hero portraits',
      'High-resolution digital gallery ready for large-format prints',
    ],
    faqs: [
      {
        question: 'How many outfits can we wear during a pre-wedding shoot?',
        answer:
          'Most sessions comfortably accommodate 2 to 4 outfit changes, blending traditional elegance with contemporary editorial looks.',
      },
      {
        question: 'Can we shoot both indoors at your studio and outdoors?',
        answer:
          'Yes, many couples pair controlled studio portraits at our Surat studio with outdoor golden-hour or heritage locations.',
      },
      {
        question: 'How long does a typical pre-wedding session take?',
        answer:
          'Sessions range from a focused half-day shoot (4 hours) to a full-day multi-location production.',
      },
    ],
  },
  'maternity-photography': {
    overview:
      'Motherhood is quiet strength and radiant grace. Our maternity photography celebrates this transformative season with soft, sculptural lighting, flowing silhouettes, and an unhurried studio atmosphere designed around your comfort.',
    idealFor:
      'Expecting mothers and couples wanting timeless, tasteful portraits that honor the anticipation of welcoming a new life.',
    approach:
      'Whether in our climate-controlled Katargam studio or an intimate outdoor setting, we pace every session gently with breaks, flattering angles, and thoughtful wardrobe guidance.',
    deliverables: [
      'Private, comfortable studio environment with styling lounge',
      'Solo, partner, and sibling portrait compositions',
      'Soft, natural skin retouching preserving authentic glow',
      'Curated digital gallery and fine-art print options',
    ],
    faqs: [
      {
        question: 'What is the best time during pregnancy for a maternity shoot?',
        answer:
          'Between 28 and 34 weeks is ideal, when the baby bump is beautifully defined while you still feel comfortable posing.',
      },
      {
        question: 'Can my partner and older children join the session?',
        answer:
          'Yes, we love including partners and siblings to capture the whole family’s anticipation together.',
      },
      {
        question: 'What should I wear for a maternity session?',
        answer:
          'Flowing gowns, fitted knits, and neutral or jewel-toned fabrics photograph wonderfully. We share a styling guide upon booking.',
      },
    ],
  },
  'baby-shower-photography': {
    overview:
      'A baby shower or seemant ceremony gathers your closest loved ones to bless the upcoming arrival. We document the warmth, traditional rituals, thoughtful decor, and candid joy of your celebration.',
    idealFor:
      'Families hosting traditional seemant ceremonies or modern baby showers who want every blessing, decor detail, and family portrait preserved.',
    approach:
      'Our team blends quietly into the celebration, capturing emotional family interactions alongside crisp, well-lit group portraits.',
    deliverables: [
      'Full coverage of rituals, decor, and candid moments',
      'Organized family and guest group portraits',
      'Color-corrected high-resolution online gallery',
      'Fast turnaround so you can share memories with loved ones',
    ],
    faqs: [
      {
        question: 'How long is typical baby shower coverage?',
        answer:
          'Most baby shower bookings range from 3 to 5 hours, covering venue details, rituals, games, and family portraits.',
      },
      {
        question: 'Do you also capture short highlight reels?',
        answer:
          'Yes, cinematic highlight reels can be added to any baby shower photography package.',
      },
      {
        question: 'When are the photos delivered?',
        answer:
          'Edited galleries are typically delivered within 10 to 14 days of the event.',
      },
    ],
  },
  'born-baby': {
    overview:
      'The earliest days of a newborn’s life pass in a heartbeat. Our newborn and born-baby sessions are thoughtfully paced around your baby’s feeding and sleeping rhythm in a warm, sanitized, and calm studio setting.',
    idealFor:
      'New parents wanting gentle, timeless portraits of their newborn’s tiny details, peaceful expressions, and first family moments.',
    approach:
      'Safety and baby comfort come first. We use soft natural-looking studio lighting, organic textures, and unhurried posing without harsh flashes.',
    deliverables: [
      'Warm, sanitized studio space tailored for newborns',
      'Macro detail shots of tiny hands, feet, and expressions',
      'Parent-and-baby heirloom portraits',
      'Gentle retouching with natural newborn skin tones',
    ],
    faqs: [
      {
        question: 'At what age is a born-baby shoot best scheduled?',
        answer:
          'Ideally within the first 7 to 21 days after birth, when babies sleep deeply and curl naturally.',
      },
      {
        question: 'What if the baby needs to feed or be soothed?',
        answer:
          'Our sessions are completely baby-led, with plenty of built-in time for feeding, changing, and cuddling.',
      },
      {
        question: 'Are props and wraps sanitized?',
        answer:
          'Yes, every wrap, blanket, and prop is freshly laundered and sanitized before each newborn session.',
      },
    ],
  },
  'toddler-children': {
    overview:
      'Toddlers are full of curiosity, big expressions, and unstoppable energy. Our toddler and children sessions turn playtime into expressive, storybook portraits that capture who your little one truly is right now.',
    idealFor:
      'Parents celebrating milestone months, first steps, or everyday childhood wonder with playful, authentic portraits.',
    approach:
      'Instead of forcing stiff poses, we engage children with interactive prompts, safe studio sets, and fast shutter precision to catch genuine giggles.',
    deliverables: [
      'Playful, child-friendly studio sets and backdrops',
      'Milestone and family-together portraits',
      'High-resolution, print-ready edited gallery',
      'Optional custom storybooks and wall-art frames',
    ],
    faqs: [
      {
        question: 'What if my toddler is shy or energetic?',
        answer:
          'That is completely normal. Our team takes time to warm up with your child and uses games and movement to capture natural smiles.',
      },
      {
        question: 'How long does a toddler session last?',
        answer:
          'Typically 60 to 90 minutes—long enough for variety and outfit changes without tiring your little one.',
      },
      {
        question: 'What should we bring to the studio?',
        answer:
          'Bring 2 to 3 comfortable outfits, a favorite toy or snack, and any special keepsake you would like included.',
      },
    ],
  },
  'children-photography': {
    overview:
      'Childhood is fleeting, vibrant, and deeply personal. Our children photography sessions craft expressive portraits that celebrate personality, sibling bonds, and growing milestones with editorial polish.',
    idealFor:
      'Families looking for timeless portraits of kids, siblings, and annual childhood milestones.',
    approach:
      'We combine soft, flattering studio lighting with relaxed direction so children feel confident and natural in front of the lens.',
    deliverables: [
      'Individual, sibling, and parent-child portrait combinations',
      'Multiple backdrop and lighting moods',
      'Fine-art retouching and color grading',
      'Digital gallery and archival print options',
    ],
    faqs: [
      {
        question: 'Can siblings and parents be included in the shoot?',
        answer:
          'Yes, we always encourage capturing both individual child portraits and warm family frames together.',
      },
      {
        question: 'What ages do you photograph?',
        answer:
          'We photograph children of all ages, from infants and toddlers to pre-teens and teens.',
      },
      {
        question: 'How soon should we book?',
        answer:
          'Booking 1 to 2 weeks ahead gives you the best choice of morning or afternoon studio slots.',
      },
    ],
  },
  'birthday-photography': {
    overview:
      'From first-birthday cake smashes to milestone family celebrations, our birthday photography captures the laughter, surprises, decor, and cherished connections that make the day unforgettable.',
    idealFor:
      'Parents and hosts wanting stress-free event coverage of birthday parties, themed decor, and candid guest moments.',
    approach:
      'We arrive early to photograph the venue and cake before guests arrive, then document candid reactions, games, and family portraits throughout the party.',
    deliverables: [
      'Decor, cake, and venue detail photography',
      'Candid party moments and cake-cutting coverage',
      'Family and guest group portraits',
      'Curated digital gallery delivered promptly',
    ],
    faqs: [
      {
        question: 'Do you cover both home parties and banquet venues?',
        answer:
          'Yes, we bring portable studio lighting suited for intimate home gatherings as well as large banquet halls.',
      },
      {
        question: 'Can we book a pre-birthday studio cake smash?',
        answer:
          'Yes! Many families pair a studio cake-smash or milestone portrait session with event coverage on the birthday itself.',
      },
      {
        question: 'How many hours of coverage do we need?',
        answer:
          'Most birthday celebrations are well covered in 3 to 4 hours, with flexible extensions available.',
      },
    ],
  },
  'indoor-studio-photography': {
    overview:
      'Our boutique indoor studio in Katargam, Surat offers complete control over light, mood, and backdrop. Whether you need classic executive headshots, family portraits, or creative editorial sets, every detail is sculpted with precision.',
    idealFor:
      'Individuals, couples, families, and professionals seeking clean, distraction-free portraiture in a private studio setting.',
    approach:
      'Using calibrated studio strobes, soft modifiers, and curated seamless backdrops, we tailor lighting to complement your features, wardrobe, and purpose.',
    deliverables: [
      'Private air-conditioned studio with changing lounge',
      'Custom lighting setups and backdrop choices',
      'Guided posing for confident, natural expressions',
      'Retouched high-resolution images for print and web',
    ],
    faqs: [
      {
        question: 'Where is Venner Photo Studio located?',
        answer:
          'Our studio is at B-27 Rangdarshan So-1, Dhanmora, Katargam, Surat, with easy access and appointment-based sessions.',
      },
      {
        question: 'Can I change outfits during an indoor studio session?',
        answer:
          'Yes, our studio includes a private styling lounge so you can bring multiple outfits and looks.',
      },
      {
        question: 'Is studio photography available on Sundays?',
        answer:
          'Yes, Sunday studio sessions are available by prior appointment.',
      },
    ],
  },
  'product-photography': {
    overview:
      'In modern commerce, imagery defines perceived value. Our commercial product photography delivers crisp textures, accurate color reproduction, and elevated styling for e-commerce catalogs, luxury packaging, and brand campaigns.',
    idealFor:
      'Jewelry brands, apparel labels, skincare lines, artisans, and D2C businesses looking for conversion-ready visuals.',
    approach:
      'We build custom tabletop sets, control specular highlights on glass and metal, and shoot tethered so your team can review framing and color live.',
    deliverables: [
      'Clean e-commerce packshots and styled lifestyle compositions',
      'Color-accurate calibration for web and print catalogs',
      'Dust, reflection, and micro-retouching',
      'Optimized exports for Shopify, Amazon, and social campaigns',
    ],
    faqs: [
      {
        question: 'Can we ship products directly to your Surat studio?',
        answer:
          'Yes, clients across India ship products to our studio with a shot list, or attend the shoot in person.',
      },
      {
        question: 'Do you handle reflective items like jewelry or cosmetics?',
        answer:
          'Yes, we use specialized diffusion and focus-stacking techniques for jewelry, watches, and glassware.',
      },
      {
        question: 'What is the turnaround time for commercial shoots?',
        answer:
          'Standard product catalogs are delivered within 5 to 10 business days depending on SKU volume.',
      },
    ],
  },
  'modeling-photography': {
    overview:
      'Stand out to agencies, casting directors, and fashion brands with a compelling modeling portfolio. Our modeling photography sessions combine editorial lighting, dynamic direction, and high-fashion retouching.',
    idealFor:
      'Aspiring and established models, actors, influencers, and fashion designers building lookbooks or comp cards.',
    approach:
      'We guide posture, angles, and micro-expressions across clean beauty close-ups, full-length silhouettes, and moody editorial frames.',
    deliverables: [
      'Diverse lighting setups from clean beauty to dramatic editorial',
      'Multiple wardrobe and look transitions',
      'Magazine-grade skin and garment retouching',
      'Web and print formats tailored for agencies and social media',
    ],
    faqs: [
      {
        question: 'How many looks are included in a portfolio shoot?',
        answer:
          'Most portfolio sessions include 3 to 5 distinct looks covering casual, formal, traditional, and editorial styles.',
      },
      {
        question: 'Do you help beginners who have never posed before?',
        answer:
          'Yes! We coach you step-by-step on posture, jawline angles, hand placement, and expression.',
      },
      {
        question: 'Can we bring a makeup artist or stylist?',
        answer:
          'Yes, our styling lounge comfortably accommodates your makeup artist and hair stylist.',
      },
    ],
  },
  'corporate-event-photography': {
    overview:
      'Represent your brand with polished, reliable corporate event photography. From conferences, product launches, and award nights to executive headshots, we deliver crisp visual coverage that elevates your company’s public presence.',
    idealFor:
      'Businesses, organizations, and event agencies hosting summits, galas, brand activations, or team headshot days in Surat and beyond.',
    approach:
      'Our photographers work discreetly around keynote speakers and VIP guests, delivering consistent, publication-ready imagery on tight corporate deadlines.',
    deliverables: [
      'Keynote, panel, branding, and networking coverage',
      'On-site executive portraits and team group shots',
      'Same-day or next-day press/PR highlights upon request',
      'Organized high-resolution digital archive for marketing use',
    ],
    faqs: [
      {
        question: 'Can you provide same-day photos for press releases and social media?',
        answer:
          'Yes, we offer express highlight delivery within hours of your event for PR teams and social channels.',
      },
      {
        question: 'Do you offer on-site corporate headshots for teams?',
        answer:
          'Yes, we can set up a mobile studio backdrop and lighting station right at your office.',
      },
      {
        question: 'How do you invoice corporate clients?',
        answer:
          'We provide formal quotations, GST-compliant invoicing, and clear licensing terms for commercial use.',
      },
    ],
  },
};

function getFallbackEditorial(title: string): ServiceEditorialContent {
  return {
    overview: `At Venner Photo Studio in Surat, our ${title} service is crafted with an editorial eye, thoughtful lighting, and calm direction. Every session is tailored to preserve authentic emotion and refined visual detail.`,
    idealFor: `Clients seeking timeless, high-resolution ${title.toLowerCase()} with personalized planning, professional studio or on-location lighting, and meticulous post-production.`,
    approach:
      'From initial concept consultation to final color-calibrated delivery, our photographers and retouchers handle every detail so your experience feels effortless.',
    deliverables: [
      'Pre-session consultation for styling, timing, and mood',
      'Professional camera and studio/on-location lighting setup',
      'Hand-curated selection with fine-art color grading',
      'High-resolution digital gallery ready for print and sharing',
    ],
    faqs: [
      {
        question: `How do I book a ${title} session?`,
        answer:
          'Use our online booking form or call +91 98259 83437 to check availability and customize your session.',
      },
      {
        question: 'Where are sessions conducted?',
        answer:
          'Sessions take place at our boutique studio in Katargam, Surat or on location across Gujarat and beyond.',
      },
      {
        question: 'How long does editing and delivery take?',
        answer:
          'Most portrait and commercial galleries are delivered within 1 to 3 weeks; full wedding collections take 4 to 6 weeks.',
      },
    ],
  };
}

interface ServiceDetailsSectionProps {
  serviceTitle: string;
  serviceSlug: string;
  shortDescription?: string;
}

export default function ServiceDetailsSection({
  serviceTitle,
  serviceSlug,
  shortDescription,
}: ServiceDetailsSectionProps) {
  const editorial = SERVICE_EDITORIAL_MAP[serviceSlug] || getFallbackEditorial(serviceTitle);

  return (
    <section className="py-16 md:py-24 bg-[#F9F7F4] border-t border-neutral-200/60">
      <div className="max-w-6xl mx-auto px-6 md:px-8 space-y-20">
        {/* Editorial Overview & Ideal For */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[#C9A86C] font-sans text-xs font-semibold tracking-[0.25em] uppercase block">
              About This Collection
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-light tracking-wide text-[#1A1A1A]">
              Crafting Timeless {serviceTitle}
            </h2>
            {shortDescription && (
              <p className="text-[#1A1A1A] font-sans text-base md:text-lg leading-relaxed font-normal">
                {shortDescription}
              </p>
            )}
            <p className="text-neutral-600 font-sans text-sm md:text-base leading-relaxed">
              {editorial.overview}
            </p>
            <p className="text-neutral-600 font-sans text-sm md:text-base leading-relaxed">
              {editorial.approach}
            </p>
          </div>

          <div className="lg:col-span-5 bg-white border border-neutral-200/80 p-8 md:p-10 shadow-sm space-y-6">
            <div>
              <span className="text-[#C9A86C] font-sans text-[11px] font-semibold tracking-[0.2em] uppercase block mb-2">
                Who It&apos;s For
              </span>
              <p className="text-neutral-600 font-sans text-sm leading-relaxed">
                {editorial.idealFor}
              </p>
            </div>

            <div className="border-t border-neutral-100 pt-6">
              <span className="text-[#C9A86C] font-sans text-[11px] font-semibold tracking-[0.2em] uppercase block mb-4">
                What&apos;s Included
              </span>
              <ul className="space-y-3">
                {editorial.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-neutral-700 font-sans">
                    <CheckCircle2 className="w-4 h-4 text-[#C9A86C] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 3-Step Studio Experience */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <div className="bg-white border border-neutral-200/70 p-7 space-y-3">
            <Sparkles className="w-5 h-5 text-[#C9A86C]" />
            <h3 className="font-serif text-xl font-light text-[#1A1A1A]">
              1. Personal Consultation
            </h3>
            <p className="text-neutral-600 font-sans text-sm leading-relaxed">
              We align on mood, wardrobe, lighting style, and schedule before your session so every frame feels intentional.
            </p>
          </div>
          <div className="bg-white border border-neutral-200/70 p-7 space-y-3">
            <Camera className="w-5 h-5 text-[#C9A86C]" />
            <h3 className="font-serif text-xl font-light text-[#1A1A1A]">
              2. Guided Production
            </h3>
            <p className="text-neutral-600 font-sans text-sm leading-relaxed">
              Our team handles lighting, composition, and relaxed posing direction at our Surat studio or your chosen venue.
            </p>
          </div>
          <div className="bg-white border border-neutral-200/70 p-7 space-y-3">
            <Clock className="w-5 h-5 text-[#C9A86C]" />
            <h3 className="font-serif text-xl font-light text-[#1A1A1A]">
              3. Fine-Art Delivery
            </h3>
            <p className="text-neutral-600 font-sans text-sm leading-relaxed">
              Every selected photograph is hand-edited for balanced color and timeless skin tones, delivered in a private gallery.
            </p>
          </div>
        </div>

        {/* FAQs */}
        <div>
          <SectionHeader
            title="Frequently Asked Questions"
            subtitle="Session Details"
            align="center"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {editorial.faqs.map((faq, idx) => (
              <div key={idx} className="bg-white border border-neutral-200/70 p-7 space-y-3">
                <h3 className="font-serif text-lg font-normal text-[#1A1A1A] leading-snug">
                  {faq.question}
                </h3>
                <p className="text-neutral-600 font-sans text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/services"
              className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#1A1A1A] hover:text-[#C9A86C] transition-colors border-b border-[#C9A86C] pb-1"
            >
              Explore All Photography Services →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
