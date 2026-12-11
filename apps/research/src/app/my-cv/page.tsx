import { Download } from 'lucide-react';
import type { Metadata } from 'next';
import { CvViewer } from '@hoigreen/ui/components/cv/cv-viewer';
import { Button } from '@hoigreen/ui/components/ui/button';
import { profile } from '@/content/profile';

export const metadata: Metadata = { title: 'My CV' };

export default function CvPage() {
  return (
    <section className="min-h-screen pt-12">
      <div className="container">
        <h1 className="section-title mx-auto mb-8 text-center xl:mb-16">My CV</h1>

        <div className="mx-auto mb-8 max-w-[1000px] xl:mb-16">
          <CvViewer file={profile.cvPath} />
        </div>

        <div className="mb-12 flex justify-center">
          <Button asChild>
            <a href={profile.cvPath} download>
              Download my CV
              <Download size={16} />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
