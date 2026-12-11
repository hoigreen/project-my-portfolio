'use client';

import { useTranslations } from 'next-intl';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Project } from '@/content/projects';
import { ProjectCard } from './project-card';

const ALL = 'all';

export function ProjectGallery({ projects, categories }: { projects: Project[]; categories: string[] }) {
  const t = useTranslations('projects');
  const tabs = [{ value: ALL, label: t('all') }, ...categories.map((category) => ({ value: category, label: category }))];

  return (
    <Tabs defaultValue={ALL} className="mb-24 xl:mb-48">
      <TabsList className="mx-auto mb-12 grid h-full w-full grid-cols-2 md:grid-cols-4 md:border lg:max-w-[640px] dark:border-none">
        {tabs.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value}>
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>

      {tabs.map((tab) => (
        <TabsContent key={tab.value} value={tab.value}>
          <div className="grid grid-cols-1 gap-4 text-lg sm:grid-cols-2 lg:grid-cols-3 xl:mt-8">
            {projects
              .filter((project) => tab.value === ALL || project.category === tab.value)
              .map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
