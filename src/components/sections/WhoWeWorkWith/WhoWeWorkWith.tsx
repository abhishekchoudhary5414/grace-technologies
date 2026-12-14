'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Building2, Network, Code2 } from 'lucide-react';
import Container from '@/components/common/Container/Container';
import SectionHeading from '@/components/common/SectionHeading/SectionHeading';
import styles from './WhoWeWorkWith.module.css';

const AUDIENCES = [
  {
    number: '01',
    icon: Rocket,
    title: 'Startups & Founders',
    description:
      'Turning business ideas into scalable digital products and technology platforms.',
  },
  {
    number: '02',
    icon: Building2,
    title: 'Small & Medium-Sized Businesses',
    description:
      'Modernizing operations, automating workflows and strengthening digital capabilities.',
  },
  {
    number: '03',
    icon: Network,
    title: 'Growing & Mid-Market Organizations',
    description:
      'Connecting enterprise systems, improving operational efficiency and advancing digital transformation.',
  },
  {
    number: '04',
    icon: Code2,
    title: 'Technology & SaaS Companies',
    description:
      'Supporting product development, engineering, integrations and ongoing technology requirements.',
  },
];

export default function WhoWeWorkWith() {
  return (
    <section id="who-we-work-with" className={styles.section}>
      <Container size="wide">
        <SectionHeading
          label="WHO WE SUPPORT"
          title="Supporting Businesses at Every Stage of Their Technology Journey."
          description="We work with organizations looking to build new digital capabilities, improve existing systems and make better use of technology."
          align="center"
        />

        <div className={styles.grid}>
          {AUDIENCES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                className={styles.card}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div className={styles.cardTop}>
                  <div className={styles.iconWrap} aria-hidden="true">
                    <Icon size={22} strokeWidth={1.8} />
                  </div>
                  <span className={styles.number}>{item.number}</span>
                </div>

                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDesc}>{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
