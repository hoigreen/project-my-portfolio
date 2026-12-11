'use client';

import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { ProjectCard } from '@/components/projects/project-card';
import type { Project } from '@/content/projects';

export function FeaturedProjectsCarousel({ projects }: { projects: Project[] }) {
  return (
    <Swiper
      slidesPerView={1}
      spaceBetween={16}
      breakpoints={{ 640: { slidesPerView: 2 } }}
      pagination={{ clickable: true }}
      modules={[Pagination]}
      className="h-[600px]"
    >
      {projects.map((project) => (
        <SwiperSlide key={project.slug}>
          <ProjectCard project={project} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
