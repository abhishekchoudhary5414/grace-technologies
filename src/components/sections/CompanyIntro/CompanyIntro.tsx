'use client';

import React, { useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Compass, Layers, ShieldCheck, ChevronDown } from 'lucide-react';
import Container from '@/components/common/Container/Container';
import Button from '@/components/common/Button/Button';
import styles from './CompanyIntro.module.css';

const PILLARS = [
  {
    icon: Compass,
    title: 'Strategic Business Alignment',
    desc: 'Connecting technology decisions with business goals to deliver meaningful results.',
    tags: ['Business goals', 'Technology decisions', 'Meaningful results'],
  },
  {
    icon: Layers,
    title: 'Tailored Technology Solutions',
    desc: 'Developing custom, scalable, and maintainable solutions designed around your business needs.',
    tags: ['Custom', 'Scalable', 'Maintainable'],
  },
  {
    icon: ShieldCheck,
    title: 'Reliable Project Delivery',
    desc: 'Ensuring transparent communication, structured project management, timely delivery, and ongoing support.',
    tags: ['Transparent communication', 'Structured management', 'Timely delivery', 'Ongoing support'],
  },
];

const CAPABILITIES = [
  'AI integration',
  'Software engineering',
  'Enterprise systems integration',
  'Digital growth',
];

const REGIONS = ['UK', 'USA', 'India'];
const AUTOPLAY_SECONDS = 6;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function CompanyIntro() {
  const reduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [paused, setPaused] = useState(false);

  const canAutoplay = autoplay && !reduceMotion;

  // Cursor-following spotlight on the card
  const handleMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, []);

  const selectPillar = (i: number) => {
    setActive(i);
    setAutoplay(false); // stop auto-advancing once the visitor takes control
  };

  const advance = () => setActive((prev) => (prev + 1) % PILLARS.length);

  return (
    <section id="company-intro" className={styles.section}>
      <Container size="wide">
        <div className={styles.grid}>
          {/* Left column */}
          <motion.div
            className={styles.leftCol}
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
          >
            <motion.span variants={item} className={styles.label}>
              Who we are
            </motion.span>

            <motion.h2 variants={item} className={styles.heading}>
              Building Technology Around Business Possibilities.
            </motion.h2>

            <motion.p variants={item} className={styles.lead}>
              We believe technology creates its greatest value when it solves the right problems.
              Grace Technologies is an AI-enabled digital transformation and engineering company
              helping businesses modernize operations, develop intelligent digital products,
              connect technology ecosystems and accelerate growth.
            </motion.p>

            <motion.ul variants={item} className={styles.capabilities} aria-label="What we combine">
              {CAPABILITIES.map((c) => (
                <li key={c} className={styles.capability}>
                  <span className={styles.capabilityBar} aria-hidden="true" />
                  {c}
                </li>
              ))}
            </motion.ul>

            <motion.div variants={item} className={styles.ctaWrap}>
              <Button href="/about" variant="secondary" size="md" icon>
                Discover Grace Technologies
              </Button>
            </motion.div>
          </motion.div>

          {/* Right column: interactive card */}
          <motion.div
            className={styles.rightCol}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              ref={cardRef}
              className={styles.card}
              data-paused={paused}
              onMouseMove={handleMove}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
            >
              <div className={styles.spotlight} aria-hidden="true" />

              <div className={styles.cardTop}>
                <span className={styles.cardTopLabel}>Delivering across</span>
                <ul className={styles.regions}>
                  {REGIONS.map((r) => (
                    <li key={r} className={styles.region}>
                      <span className={styles.regionDot} aria-hidden="true" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>

              <h3 className={styles.cardHeading}>Technology Should Move Your Business Forward.</h3>
              <p className={styles.cardText}>
                We work with organizations to identify opportunities, simplify complex processes and
                build solutions that support their business objectives. Our approach begins with
                understanding your business, not selling you a predefined technology solution.
              </p>

              <ul className={styles.pillars}>
                {PILLARS.map((p, i) => {
                  const Icon = p.icon;
                  const isActive = active === i;
                  return (
                    <li key={p.title} className={`${styles.pillar} ${isActive ? styles.pillarActive : ''}`}>
                      <button
                        type="button"
                        id={`pillar-btn-${i}`}
                        className={styles.pillarBtn}
                        aria-expanded={isActive}
                        aria-controls={`pillar-panel-${i}`}
                        onClick={() => selectPillar(i)}
                      >
                        <span className={styles.pillarIcon}>
                          <Icon size={18} strokeWidth={1.75} />
                        </span>
                        <span className={styles.pillarTitle}>{p.title}</span>
                        <ChevronDown size={18} className={styles.chevron} aria-hidden="true" />
                      </button>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            id={`pillar-panel-${i}`}
                            role="region"
                            aria-labelledby={`pillar-btn-${i}`}
                            className={styles.panel}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                          >
                            <div className={styles.panelInner}>
                              <p className={styles.pillarDesc}>{p.desc}</p>
                              <ul className={styles.tags}>
                                {p.tags.map((t) => (
                                  <li key={t} className={styles.tag}>{t}</li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {isActive && canAutoplay && (
                        <span
                          key={`progress-${i}`}
                          className={styles.progress}
                          style={{ animationDuration: `${AUTOPLAY_SECONDS}s` }}
                          onAnimationEnd={advance}
                          aria-hidden="true"
                        />
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}