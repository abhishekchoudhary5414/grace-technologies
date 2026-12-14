'use client';

import React from 'react';
import { motion } from 'framer-motion';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import Container from '@/components/common/Container/Container';
import Button from '@/components/common/Button/Button';
import HeroVisual from './HeroVisual/HeroVisual';
import { openEnquiryModal } from '@/utils/modal';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Background architectural grid and ambient particles */}
      <div className={styles.gridOverlay} />
      <div className={styles.radialBackdrop} />

      <Container size="wide" className={styles.container}>
        <div className={styles.heroGrid}>
          {/* LEFT SIDE: Brand Intro, Headline, Description, CTAs & Metrics */}
          <div className={styles.leftCol}>
            <motion.div
              className={styles.badgeWrap}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className={styles.badgePulse} />
              <span className={styles.badgeText}>
                AI-ENABLED DIGITAL TRANSFORMATION & ENGINEERING
              </span>
            </motion.div>

            <motion.h1
              className={styles.headline}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Transforming Business Challenges Into Intelligent{' '}
              <span className={styles.highlightText}>Digital Solutions</span>
            </motion.h1>

            <motion.p
              className={styles.supportingText}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
            >
              We help businesses modernize operations, build intelligent digital products, connect enterprise systems and accelerate growth through AI, software engineering, automation and technology integration.
            </motion.p>
            <motion.div
              className={styles.actions}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <Button href="/services" variant="primary" size="lg" icon>
                Explore Our Services
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => openEnquiryModal()}
              >
                Discuss Your Project
              </Button>
            </motion.div>

            {/* Interactive trust metrics strip */}
            <motion.div
              className={styles.metricStrip}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
            >
              <div className={styles.metricItem}>
                <span className={styles.metricNum}>UK, US & India</span>
                <span className={styles.metricLabel}>Strategic Bilateral Delivery</span>
              </div>
              <div className={styles.metricDivider} />
              <div className={styles.metricItem}>
                <span className={styles.metricNum}>6 Pillars</span>
                <span className={styles.metricLabel}>Web, App, Software, Merchant, AI & Growth</span>
              </div>
              <div className={styles.metricDivider} />
              <div className={styles.metricItem}>
                <span className={styles.metricNum}>Enterprise</span>
                <span className={styles.metricLabel}>Engineering & Governance</span>
              </div>
            </motion.div>

            <div className={styles.tagline}><p>Technology built around your business. Solutions designed for what comes next.</p></div>
          </div>

          {/* RIGHT SIDE: Interactive 6-Platform Connected Technology Visual */}
          <div className={styles.rightCol}>
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.3 }}
            >
              <HeroVisual />
            </motion.div>
          </div>
        </div>


      </Container>
    </section>
  );
}
