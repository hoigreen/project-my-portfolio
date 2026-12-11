'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString();

const MAX_PAGE_WIDTH = 1000;

export function CvDocument({ file }: { file: string }) {
  const t = useTranslations('cv');
  const containerRef = useRef<HTMLDivElement>(null);
  const [numPages, setNumPages] = useState(0);
  const [width, setWidth] = useState<number>();

  // Fit pages to the container instead of switching between fixed scales.
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.min(entry.contentRect.width, MAX_PAGE_WIDTH));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="w-full">
      <Document
        file={file}
        onLoadSuccess={({ numPages: total }) => setNumPages(total)}
        loading={<p className="text-muted-foreground py-24 text-center">{t('loading')}</p>}
        error={<p className="text-destructive py-24 text-center">{t('error')}</p>}
        className="border-primary/40 flex flex-col items-center gap-4 overflow-hidden rounded-lg border py-4"
      >
        {width !== undefined &&
          Array.from({ length: numPages }, (_, index) => (
            <Page key={index + 1} pageNumber={index + 1} width={width - 32} />
          ))}
      </Document>
    </div>
  );
}
