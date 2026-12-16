import React from 'react';
import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Hero from '@/components/sections/Hero/Hero';

const CompanyIntro = dynamic(() => import('@/components/sections/CompanyIntro/CompanyIntro'));
const ServicesOverview = dynamic(() => import('@/components/sections/ServicesOverview/ServicesOverview'));
const TechMarquee = dynamic(() => import('@/components/sections/TechMarquee/TechMarquee'));
const Projects = dynamic(() => import('@/components/sections/Projects/Projects'));
const ClientSection = dynamic(() => import('@/components/sections/ClientSection/ClientSection'));
const WhyChooseUs = dynamic(() => import('@/components/sections/WhyChooseUs/WhyChooseUs'));
const HowWeWork = dynamic(() => import('@/components/sections/HowWeWork/HowWeWork'));
const PartnershipSection = dynamic(() => import('@/components/sections/PartnershipSection/PartnershipSection'));
const WhoWeWorkWith = dynamic(() => import('@/components/sections/WhoWeWorkWith/WhoWeWorkWith'));
const Testimonials = dynamic(() => import('@/components/sections/Testimonials/Testimonials'));
const CTASection = dynamic(() => import('@/components/common/CTASection/CTASection'));
const HomeContactSection = dynamic(() => import('@/components/sections/HomeContactSection/HomeContactSection'));
const GlobalOffices = dynamic(() => import('@/components/sections/GlobalOffices/GlobalOffices'));

import { constructMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = constructMetadata({
  title: 'Digital & Technology Solutions UK',
  description:
    'UK-led Grace Technologies delivers AI automation, custom software, merchant solutions, and digital growth for businesses.',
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
