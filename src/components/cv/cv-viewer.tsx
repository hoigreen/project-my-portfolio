'use client';

import dynamic from 'next/dynamic';

/** react-pdf/pdf.js only runs in the browser, so the viewer is never server-rendered. */
export const CvViewer = dynamic(() => import('./cv-document').then((mod) => mod.CvDocument), { ssr: false });
