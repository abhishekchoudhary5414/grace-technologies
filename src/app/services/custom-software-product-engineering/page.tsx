import React from 'react';
import type { Metadata } from 'next';
import Container from '@/components/common/Container/Container';
import SectionHeading from '@/components/common/SectionHeading/SectionHeading';
import ServiceDetailHero from '@/components/sections/ServiceDetailHero/ServiceDetailHero';
import FaqAccordion from '@/components/sections/FaqAccordion/FaqAccordion';
import ServiceCTASection from '@/components/sections/ServiceCTASection/ServiceCTASection';
import Breadcrumb from '@/components/common/Breadcrumb/Breadcrumb';
import LocationNavigation from '@/components/sections/LocationNavigation/LocationNavigation';
import JsonLd from '@/components/seo/JsonLd';
import { constructMetadata } from '@/lib/seo/metadata';
import { getServiceSchema, getBreadcrumbSchema, getFaqSchema } from '@/lib/seo/schema';
import { SEO_CONFIG } from '@/lib/seo/config';
import { SERVICES_DATA } from '@/config/site';
import styles from '../service-page.module.css';

const service = SERVICES_DATA.find((s) => s.id === 'website-development') || SERVICES_DATA[0];

export const metadata: Metadata = constructMetadata({
  title: 'Website Development Company UK',
  description:
    'Get reliable website development in the UK. Grace Technologies builds bespoke business websites, e-commerce stores and web applications to support growth.',
  canonicalPath: '/services/website-development',
  keywords: [
    'Website development company UK',
    'Custom website development UK',
    'Business website development',
    'E-commerce website development',
    'Web application development',
    'Next.js development services',
  ],
});

export default function WebsiteDevelopmentPage() {
  const serviceSchema = getServiceSchema({
    name: 'Website Development Services UK',
    description:
      'Custom website development, scalable e-commerce solutions, web application engineering, and technical SEO architecture.',
    url: `${SEO_CONFIG.siteUrl}/services/website-development`,
    serviceType: 'Website Development',
  });

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: SEO_CONFIG.siteUrl },
    { name: 'Services', url: `${SEO_CONFIG.siteUrl}/services` },
    { name: 'Website Development', url: `${SEO_CONFIG.siteUrl}/services/website-development` },
  ]);

  const faqSchema = getFaqSchema(
    service.faqs ? service.faqs.map((f) => ({ question: f.question, answer: f.answer })) : []
  );

  return (
    <div className={styles.page}>
      <JsonLd data={[serviceSchema, breadcrumbSchema, faqSchema]} />
      <Breadcrumb
        items={[
          { label: 'Services', href: '/services' },
          { label: 'Website Development' },
        ]}
        backHref="/services"
        backLabel="Back to Services"
      />

      {/* Hero with Visual */}
      <ServiceDetailHero
        serviceId={service.id}
        serviceTitle={service.title}
        number={service.number}
        tagline={service.tagline}
        headline={service.headline}
        description={service.description}
      />

      {/* Capabilities Section */}
      <section id="capabilities" className={styles.section}>
        <Container size="wide">
          <SectionHeading
            label="FULL-STACK CAPABILITIES"
            title="Engineered to Perform at Scale."
            description="Our web solutions integrate cutting-edge Next.js architecture, TypeScript type safety, and clean semantic structures."
            align="left"
          />

          <div className={styles.capabilitiesGrid}>
            {service.capabilities.map((cap) => (
              <div key={cap.title} className={styles.capCard}>
                <div className={styles.capHeader}>
                  <div className={styles.capIconBullet} />
                  <h3 className={styles.capTitle}>{cap.title}</h3>
                </div>
                <p className={styles.capDesc}>{cap.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Benefits Section */}
      <section className={styles.benefitsSection}>
        <Container size="wide">
          <SectionHeading
            label="MEASURABLE IMPACT"
            title="Strategic Advantages for Your Brand."
            description="Why industry-leading organisations trust Grace Technologies with their core digital presence."
            align="left"
          />

          <div className={styles.benefitsGrid}>
            {service.benefits.map((benefit, i) => (
              <div key={benefit.title} className={styles.benefitCard}>
                <span className={styles.benefitIndex}>0{i + 1}</span>
                <h3 className={styles.benefitTitle}>{benefit.title}</h3>
                <p className={styles.benefitDesc}>{benefit.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Process Section */}
      <section className={styles.section}>
        <Container size="wide">
          <SectionHeading
            label="DELIVERY WORKFLOW"
            title="Our Structured Development Lifecycle."
            description="From requirements architecture in the UK to high-precision engineering via Ank Square Private Limited (India)."
            align="center"
          />

          <div className={styles.processGrid}>
            {service.process.map((step) => (
              <div key={step.step} className={styles.processCard}>
                <div className={styles.stepNum}>{step.step}</div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQs Section */}
      <section className={styles.faqSection}>
        <Container size="narrow">
          <SectionHeading
            label="QUESTIONS & CLARIFICATIONS"
            title="Frequently Asked Questions."
            description="Clear answers regarding our web development engagements, intellectual property, and technical stack."
            align="center"
          />

          <FaqAccordion faqs={service.faqs} />
        </Container>
      </section>

      {/* Regional UK Locations Navigation */}
      <Container size="wide">
        <LocationNavigation
          currentServiceSlug="website-development"
          serviceTitle="Website Development"
        />
      </Container>

      {/* Enquiry CTA */}
      <ServiceCTASection
        title="Ready to Build Your Flagship Web Experience?"
        description="Let's discuss your technical specifications and business targets. Our engineering team is ready to deliver."
        primaryCtaText="Request a Web Consultation"
        serviceTitle={service.title}
      />
    </div>
  );
}
