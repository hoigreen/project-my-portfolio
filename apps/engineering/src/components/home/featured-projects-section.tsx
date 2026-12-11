import Link from 'next/link';
import { Button } from '@hoigreen/ui/components/ui/button';
import { featuredProjects } from '@/content/projects';
import { FeaturedProjectsCarousel } from './featured-projects-carousel';

export function FeaturedProjectsSection() {
  return (
    <section className="relative mt-24 mb-12 xl:mb-48">
      <div className="container overflow-hidden">
        <div className="mx-auto mb-12 flex max-w-[400px] flex-col items-center justify-center text-center xl:mx-0 xl:h-[400px] xl:items-start xl:text-left">
          <h2 className="section-title mb-4">Projects Featured</h2>
          <p className="subtitle mb-8">
            Crafting innovative web solutions with amazing frontend and backend technologies. Elevating projects with
            unique features.
          </p>
          <Button asChild>
            <Link href="/projects">All my projects</Link>
          </Button>
        </div>

        <div className="top-0 right-0 xl:absolute xl:max-w-[1000px]">
          <FeaturedProjectsCarousel projects={featuredProjects} />
        </div>
      </div>
    </section>
  );
}
