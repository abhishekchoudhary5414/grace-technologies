'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Container from '@/components/common/Container/Container';
import SectionHeading from '@/components/common/SectionHeading/SectionHeading';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import MemoryIcon from '@mui/icons-material/Memory';
import HubIcon from '@mui/icons-material/Hub';
import PsychologyIcon from '@mui/icons-material/Psychology';
import ViewQuiltIcon from '@mui/icons-material/ViewQuilt';
import PublicIcon from '@mui/icons-material/Public';
import styles from './WhyChooseUs.module.css';

const strengths = [
  {
    icon: BusinessCenterIcon,
    number: '01',
    title: 'Business-First Thinking',
    description: 'We start by understanding the business problem and identifying the right technology approach.',
  },
  {
    icon: MemoryIcon,
    number: '02',
    title: 'Connected Technology Capabilities',
    description: 'AI, software engineering, automation, integration and digital growth capabilities come together under one technology partner.',
  },
  {
    icon: HubIcon,
    number: '03',
    title: 'Solutions Built Around Your Needs',
    description: 'We develop and implement solutions based on your business requirements, existing systems and future objectives.',
  },
  {
    icon: PsychologyIcon,
    number: '04',
    title: 'Structured Delivery Approach',
    description: 'We emphasize clear requirements, solution architecture, quality engineering and transparent project communication.',
  },
  {
    icon: ViewQuiltIcon,
    number: '05',
    title: 'Responsible Innovation & Future Readiness',
    description: 'We adopt emerging technologies thoughtfully, integrating AI and automation where they create meaningful business value and support future growth.',
  },
  {
    icon: PublicIcon,
    number: '06',
    title: 'Long-Term Technology Partnership',
    description: 'Our focus extends beyond implementation towards application improvement, optimization and evolving business needs.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className={styles.section}>
      <Container size="wide">
        <SectionHeading
          label="THE GRACE ADVANTAGE"
          title="Why Grace Technologies?"
          description="Choosing the right technology partner is about more than technical expertise. It is about finding a team that understands your business, communicates clearly and takes responsibility for delivering practical solutions."
          align="center"
        />

        <div className={styles.editorialGrid}>
          {strengths.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.number}
                className={styles.editorialCard}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className={styles.cardTop}>
                  <div className={styles.iconCircle}>
                    <Icon className={styles.icon} />
                  </div>
                  <span className={styles.cardNumber}>{item.number}</span>
                </div>
                <p className={styles.cardTitle}>{item.title}</p>
                <p className={styles.cardDescription}>{item.description}</p>
                <div className={styles.bottomBorder} />
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
