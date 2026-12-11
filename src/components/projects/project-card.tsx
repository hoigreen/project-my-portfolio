'use client';

import { Link2Icon } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { RiGithubFill } from 'react-icons/ri';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader } from '@/components/ui/card';
import type { Project } from '@/content/projects';

const actionClassName =
  'bg-secondary flex size-[54px] scale-0 items-center justify-center rounded-full opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-within:scale-100 group-focus-within:opacity-100';

export function ProjectCard({ project }: { project: Project }) {
  const t = useTranslations('projects');

  return (
    <Card className="group relative h-[540px] overflow-hidden">
      <CardHeader className="p-0">
        <div className="dark:bg-secondary relative flex h-[300px] w-full items-center justify-center overflow-hidden rounded-lg bg-green-50 xl:bg-[url(/project/project-bg-light.png)] xl:bg-[110%] xl:bg-no-repeat dark:xl:bg-[url(/project/project-bg-dark.png)]">
          <Image
            src={project.image}
            width={247}
            height={250}
            alt=""
            className="absolute bottom-1 shadow-2xl"
          />

          <div className="flex items-center gap-x-8">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('live', { name: project.name })}
                className={actionClassName}
              >
                <Link2Icon aria-hidden />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('source', { name: project.name })}
                className={actionClassName}
              >
                <RiGithubFill size={24} aria-hidden />
              </a>
            )}
          </div>
        </div>
      </CardHeader>

      <div className="no-scrollbar h-[320px] overflow-y-scroll px-8 py-6">
        <Badge className="absolute top-4 left-5 mb-2 text-sm font-semibold capitalize">{project.category}</Badge>
        <h3 className="h4 mb-2">{project.name}</h3>
        <p className="text-muted-foreground line-clamp-5 text-justify text-sm xl:text-lg">{project.description}</p>
      </div>
    </Card>
  );
}
