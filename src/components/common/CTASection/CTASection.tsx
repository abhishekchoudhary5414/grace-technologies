'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Container from '../Container/Container';
import Button from '../Button/Button';
import styles from './CTASection.module.css';

interface CTASectionProps {
  title?: string;
  description?: string;
  primaryCtaText?: string;
  primaryCtaHref?: string;
  onPrimaryCtaClick?: () => void;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  badge?: string;
}

export default function CTASection({
  title = `Have a Business Challenge? Let's Find the Right Technology Solution.`,
  description = "Whether you are planning a new digital product, looking to automate business operations, connecting existing systems or improving your digital performance, let's explore how the right technology approach can help. Start with a conversation. We will focus on understanding your requirements and mapping a practical solution around your business objectives.",
  primaryCtaText = 'Start a Conversation',
  primaryCtaHref = '/contact',
  onPrimaryCtaClick,
  secondaryCtaText,
  secondaryCtaHref,
  badge = 'ELEVATE YOUR BUSINESS',
}: CTASectionProps) {
  return (
    <section className={styles.section}>
      <div className={styles.backgroundGrid} />
      <div className={styles.glow} />
      <Container size="narrow">
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.7 }}
        >
          {badge && <span className={styles.badge}>{badge}</span>}
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.description}>{description}</p>
          <div className={styles.actions}>
            <Button
              href={onPrimaryCtaClick ? undefined : primaryCtaHref}
              onClick={onPrimaryCtaClick}
              variant="primary"
              size="lg"
              icon
            >
              {primaryCtaText}
            </Button>
            {secondaryCtaText && secondaryCtaHref && (
              <Button href={secondaryCtaHref} variant="outline" size="lg">
                {secondaryCtaText}
              </Button>
            )}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

