'use client';

import React, { useState, useMemo } from 'react';
import Container from '@/components/common/Container/Container';
import ProjectsHeader from './ProjectsHeader';
import ProjectFilters, { CategoryFilter } from './ProjectFilters';
import ProjectCarousel from './ProjectCarousel';
import ProjectStats from './ProjectStats';
import { PROJECTS_DATA, ProjectItem } from '@/data/projects';
import styles from './Projects.module.css';

interface ProjectsProps {
  initialProjects?: ProjectItem[];
}

export default function Projects({ initialProjects = PROJECTS_DATA }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All Projects');

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All Projects') {
      return initialProjects;
    }
    return initialProjects.filter((p) => p.category === selectedCategory);
  }, [initialProjects, selectedCategory]);

  return (
    <section id="projects" className={styles.section} aria-label="Our Projects & Portfolio">
      <div className={styles.backgroundDecor} />
      <div className={styles.ambientOrbitalLine} />

      <Container size="wide">
        {/* Editorial Section Header matching reference image */}
        <ProjectsHeader
          label="SELECTED WORK"
          title="Turning Ideas Into Practical"
          highlightText="Digital Solutions"
          description="Explore selected projects that demonstrate our experience across digital platforms, software engineering, integrations and technology implementation. We believe the value of a technology solution is measured by the problem it addresses and the outcome it enables."
          viewAllHref="/projects"
        />

        {/* Interactive Category Filter Pills */}
        <ProjectFilters
          activeCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* 4-Card Responsive Carousel Showcase */}
        <ProjectCarousel projects={filteredProjects} />

        {/* Bottom Refined Information Strip */}
        {/* <ProjectStats /> */}
      </Container>
    </section>
  );
}

