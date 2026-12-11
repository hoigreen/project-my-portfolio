import type { Metadata } from 'next';
import { ProjectGallery } from '@/components/projects/project-gallery';
import { projectCategories, projects } from '@/content/projects';

export const metadata: Metadata = { title: 'My Projects' };

export default function ProjectsPage() {
  return (
    <section className="min-h-screen pt-12">
      <div className="container">
        <h1 className="section-title mx-auto mb-8 text-center xl:mb-16">My Projects</h1>
        <ProjectGallery projects={projects} categories={projectCategories} />
      </div>
    </section>
  );
}
