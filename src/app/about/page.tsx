import React from 'react';
import type { Metadata } from 'next';
import Container from '@/components/common/Container/Container';
import SectionHeading from '@/components/common/SectionHeading/SectionHeading';
import CTASection from '@/components/common/CTASection/CTASection';
import AboutHeroVisual from '@/components/sections/AboutHeroVisual/AboutHeroVisual';
import Breadcrumb from '@/components/common/Breadcrumb/Breadcrumb';
import JsonLd from '@/components/seo/JsonLd';
import { constructMetadata } from '@/lib/seo/metadata';
import { getBreadcrumbSchema } from '@/lib/seo/schema';
import { SEO_CONFIG } from '@/lib/seo/config';
import styles from './about.module.css';

export const metadata: Metadata = constructMetadata({
  title: 'About Grace Technologies | Our Expertise & Approach',
  description:
    'Learn how Grace Technologies connects business understanding with AI, automation, software engineering, integration and digital growth.',
  canonicalPath: '/about',
  keywords: [
    'UK technology company',
    'Technology solutions company',
    'UK technology partner',
    'Digital engineering services',
    'UK India technology partnership',
  ],
});

export default function AboutPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: SEO_CONFIG.siteUrl },
    { name: 'About Us', url: `${SEO_CONFIG.siteUrl}/about` },
  ]);

  return (
    <div className={styles.page}>
      <JsonLd data={breadcrumbSchema} />
      <Breadcrumb
        items={[{ label: 'About Us' }]}
        backHref="/"
        backLabel="Back to Home"
      />

      <section className={styles.heroSection}>
        <Container size="wide">
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <span className={styles.badge}>Building Technology Around Business Possibilities</span>
              <h1 className={styles.heroTitle}>
                We believe technology creates its greatest value when it solves the right problems.
              </h1>
              <p className={styles.heroSubtitle}>
                Grace Technologies is an AI-enabled digital transformation and engineering company helping businesses modernize operations, develop intelligent digital products, connect technology ecosystems and accelerate growth.
              </p>
              <p className={styles.heroSubtitle}>
                We bring together business understanding, software engineering, automation, artificial intelligence and technology integration to turn complex business challenges into practical digital solutions.
              </p>
            </div>

            <div className={styles.heroVisualWrap}>
              <AboutHeroVisual />
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.storySection}>
        <Container size="wide">
          <div className={styles.storyGrid}>
            <div className={styles.storyLeft}>
              <span className={styles.subBadge}>Who We Are</span>
              <h2 className={styles.storyHeading}>A Technology Partner Focused on What Matters to Your Business.</h2>
            </div>
            <div className={styles.storyRight}>
              <p className={styles.storyText}>
                Businesses do not need more technology for the sake of technology. They need solutions that make operations smarter, systems more connected, processes more efficient and growth more sustainable.
                That is where Grace Technologies comes in.
                We combine multidisciplinary capabilities across AI and business automation, custom software engineering, enterprise integration and digital growth. This enables us to approach business challenges from multiple perspectives and build solutions aligned with each organization&apos;s objectives.
              </p>
              <p className={styles.storyText}>
                Whether it involves automating an existing process, developing a new digital product, modernizing legacy applications or connecting disconnected systems, our focus remains the same: making technology work meaningfully for your business.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.mvSection}>
        <Container size="wide">
          <div className={styles.mvGrid}>
            <div className={styles.mvCard}>
              <span className={styles.mvTag}>OUR VISION</span>
              <h3 className={styles.mvTitle}>Intelligent, Connected and Adaptable.</h3>
              <p className={styles.mvDesc}>
                To help shape a future where businesses use intelligent, connected and adaptable technology to operate better, innovate faster and grow with confidence.
              </p>
            </div>

            <div className={styles.mvCard}>
              <span className={styles.mvTag}>OUR MISSION</span>
              <h3 className={styles.mvTitle}>Bridging Challenges With Possibilities.</h3>
              <p className={styles.mvDesc}>
                To bridge the gap between business challenges and technology possibilities by delivering practical, intelligent and scalable digital solutions that create lasting business value.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.capabilitiesSection}>
        <Container size="wide">
          <SectionHeading
            label="WHAT WE DO"
            title="Connecting Business Needs With Technology Capabilities."
            description="Our capabilities are organized around four core areas."
            align="left"
          />

          <div className={styles.capabilitiesGrid}>
            <article className={styles.capabilityCard}>
              <span className={styles.capabilityNum}>01</span>
              <h3 className={styles.capabilityTitle}>AI &amp; Business Automation</h3>
              <p className={styles.capabilityText}>
                We help businesses simplify operations and improve productivity through AI-powered interactions, intelligent document processing, workflow automation and controlled AI-driven processes.
              </p>
            </article>

            <article className={styles.capabilityCard}>
              <span className={styles.capabilityNum}>02</span>
              <h3 className={styles.capabilityTitle}>Custom Software &amp; Product Engineering</h3>
              <p className={styles.capabilityText}>
                We design, develop and enhance digital products and business applications that support evolving operational needs, customer experiences and product ambitions.
              </p>
            </article>

            <article className={styles.capabilityCard}>
              <span className={styles.capabilityNum}>03</span>
              <h3 className={styles.capabilityTitle}>Enterprise Integration &amp; Modernization</h3>
              <p className={styles.capabilityText}>
                We connect business systems, streamline information flows and modernize technology environments to help organizations build more connected and efficient operations.
              </p>
            </article>

            <article className={styles.capabilityCard}>
              <span className={styles.capabilityNum}>04</span>
              <h3 className={styles.capabilityTitle}>Digital Growth &amp; Marketing</h3>
              <p className={styles.capabilityText}>
                We help businesses strengthen their digital presence, improve discoverability across search and generative AI platforms, and optimize digital channels for sustainable growth.
              </p>
            </article>
          </div>
        </Container>
      </section>

      <section className={styles.philosophySection}>
        <Container size="wide">
          <div className={styles.philosophyGrid}>
            <div>
              <span className={styles.subBadge}>Our Philosophy</span>
              <h2 className={styles.storyHeading}>Solution Mapping Over Solution Selling.</h2>
            </div>
            <div>
              <p className={styles.storyText}>
                We believe the right solution begins with the right understanding.
              </p>
              <p className={styles.storyText}>
                Every business has different objectives, operational challenges, technology environments and growth priorities. Recommending a tool or technology before understanding those factors can lead to unnecessary complexity and investment.
              </p>
              <p className={styles.storyText}>
                Our approach starts by understanding the business—not by pushing a predefined service.
              </p>
              <p className={styles.storyText}>
                We take the time to understand the challenge, evaluate the existing environment, identify opportunities and map a practical solution that aligns with business priorities.
              </p>
              <p className={styles.storyText}>
                Because the best technology solution is not necessarily the most complicated one. It is the one that solves the right problem.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.thinkingSection}>
        <Container size="wide">
          <SectionHeading
            label="HOW WE THINK ABOUT TECHNOLOGY"
            title="Intelligent Today. Adaptable for Tomorrow."
            description="Technology continues to evolve, and businesses need solutions that can evolve with it."
            align="left"
          />

          <p className={styles.thinkingIntro}>
            At Grace Technologies, we focus on combining proven engineering practices with emerging technologies such as artificial intelligence and automation. We believe in adopting innovation responsibly, integrating it where it creates genuine value and keeping business requirements at the centre of every decision.
          </p>

          <div className={styles.principlesGrid}>
            <div className={styles.principleCard}>
              <h3>Business-first thinking</h3>
              <p>Understanding the objective before recommending the technology.</p>
            </div>
            <div className={styles.principleCard}>
              <h3>Practical innovation</h3>
              <p>Applying AI and automation where they can deliver meaningful value.</p>
            </div>
            <div className={styles.principleCard}>
              <h3>Connected ecosystems</h3>
              <p>Making applications, platforms and business processes work together.</p>
            </div>
            <div className={styles.principleCard}>
              <h3>Quality-driven engineering</h3>
              <p>Building with attention to reliability, usability and maintainability.</p>
            </div>
            <div className={styles.principleCard}>
              <h3>Continuous improvement</h3>
              <p>Helping solutions adapt as business needs change.</p>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.whySection}>
        <Container size="wide">
          <div className={styles.whyBox}>
            <div className={styles.whyContent}>
              <span className={styles.subBadge}>OUR PARTNERSHIP</span>
              <h2 className={styles.whyTitle}>Building Partnerships, Not Just Delivering Projects.</h2>
              <p className={styles.whyLead}>
                We see technology as an ongoing business enabler, not a one-time implementation.
              </p>
              <p className={styles.whyLead}>
                Our goal is to build long-term working relationships based on transparency, collaboration, accountability and a shared understanding of business outcomes.
              </p>
              <p className={styles.whyLead}>
                From initial discovery and solution design to development, integration and ongoing optimization, we aim to be a dependable technology partner throughout the journey.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <CTASection
        title="Let&apos;s Build What Moves Your Business Forward."
        description="Every meaningful transformation starts with understanding where you are today and where you want to go next. Let&apos;s explore the possibilities and map the right technology solution for your business."
        primaryCtaText="Discuss Your Business Challenge"
        primaryCtaHref="/contact"
      />
    </div>
  );
}
