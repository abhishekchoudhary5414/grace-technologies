import React from 'react';
import type { Metadata } from 'next';
import Hero from '@/components/sections/Hero/Hero';
import CompanyIntro from '@/components/sections/CompanyIntro/CompanyIntro';
import ServicesOverview from '@/components/sections/ServicesOverview/ServicesOverview';
import TechMarquee from '@/components/sections/TechMarquee/TechMarquee';

import Projects from '@/components/sections/Projects/Projects';
import ClientSection from '@/components/sections/ClientSection/ClientSection';
import WhyChooseUs from '@/components/sections/WhyChooseUs/WhyChooseUs';
import HowWeWork from '@/components/sections/HowWeWork/HowWeWork';
import PartnershipSection from '@/components/sections/PartnershipSection/PartnershipSection';
import WhoWeWorkWith from '@/components/sections/WhoWeWorkWith/WhoWeWorkWith';
import Testimonials from '@/components/sections/Testimonials/Testimonials';
import CTASection from '@/components/common/CTASection/CTASection';
import HomeContactSection from '@/components/sections/HomeContactSection/HomeContactSection';
import GlobalOffices from '@/components/sections/GlobalOffices/GlobalOffices';

import { constructMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = constructMetadata({
  title: 'Digital & Technology Solutions UK',
  description:
    'UK-based Grace Technologies partners with Ank Square for website development, merchant account management, AI automation and digital marketing.',
  canonicalPath: '/',
  keywords: [
    'Technology company UK',
    'Digital solutions company',
    'Business technology services',
    'Website development UK',
    'AI automation services UK',
    'Merchant account management',
    'Digital marketing agency UK',
  ],
});

export default function HomePage() {
  return (
    <>
      {/* SECTION 1 – CINEMATIC HERO */}
      <Hero />

      {/* SECTION 2 – COMPANY INTRODUCTION */}
      <CompanyIntro />

      {/* SECTION 3 – SERVICES OVERVIEW */}
      <ServicesOverview />

      {/* SECTION 3B – ENTERPRISE TECH STACK MARQUEE */}
      <TechMarquee />

      {/* SECTION 4 – FEATURED PROJECTS (REDESIGNED HORIZONTAL CAROUSEL & FILTERS) */}
      <Projects />

      {/* SECTION 4B – PROVEN COMMERCIAL CLIENT ENGAGEMENTS */}
      <ClientSection />

      {/* SECTION 5 – WHY GRACE TECHNOLOGIES */}
      <WhyChooseUs />

      {/* SECTION 6 – HOW WE WORK */}
      <HowWeWork />

      {/* SECTION 7 – UK–INDIA PARTNERSHIP */}
      <PartnershipSection />

      {/* SECTION 8 – WHO WE WORK WITH */}
      <WhoWeWorkWith />

      {/* SECTION 9 – CLIENT TESTIMONIALS (INFINITE 3-CARD CAROUSEL) */}
      <Testimonials />

      {/* SECTION 10 – FINAL CTA */}
      <CTASection
        title="Have a Business Challenge? Let's Find the Right Technology Solution."
        description="Whether you are planning a new digital product, looking to automate business operations, connecting existing systems or improving your digital performance, let's explore how the right technology approach can help."
        primaryCtaText="Schedule a Consultation"
        primaryCtaHref="#contact-section"
        secondaryCtaText="Tell Us About Your Project"
        secondaryCtaHref="/projects"
      />

      {/* SECTION 10 – CONTACT SECTION */}
      <HomeContactSection />

      {/* SECTION 11 – BILATERAL ADDRESS & INTERACTIVE COORDINATE GLOBE */}
      <GlobalOffices />
    </>
  );
}
