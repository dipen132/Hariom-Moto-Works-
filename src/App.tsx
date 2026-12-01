/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { lazy, Suspense } from 'react';
import { RouterProvider, useRouter } from './components/RouterContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { QuickContactDock } from './components/QuickContactDock';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const BuildsPage = lazy(() =>
  import('./pages/BuildsPage').then((m) => ({ default: m.BuildsPage }))
);
const BuildDetailPage = lazy(() =>
  import('./pages/BuildDetailPage').then((m) => ({ default: m.BuildDetailPage }))
);
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const PartsPage = lazy(() =>
  import('./pages/PartsPage').then((m) => ({ default: m.PartsPage }))
);
const WorkshopPage = lazy(() =>
  import('./pages/WorkshopPage').then((m) => ({ default: m.WorkshopPage }))
);
const ProcessPage = lazy(() =>
  import('./pages/ProcessPage').then((m) => ({ default: m.ProcessPage }))
);
const GalleryPage = lazy(() =>
  import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const EnquirePage = lazy(() =>
  import('./pages/EnquirePage').then((m) => ({ default: m.EnquirePage }))
);

function PageView() {
  const { route } = useRouter();

  switch (route.name) {
    case 'home':
      return <HomePage />;
    case 'about':
      return <AboutPage />;
    case 'builds':
      return <BuildsPage />;
    case 'build-detail':
      return <BuildDetailPage slug={route.slug} />;
    case 'services':
      return <ServicesPage />;
    case 'parts':
      return <PartsPage />;
    case 'workshop':
      return <WorkshopPage />;
    case 'process':
      return <ProcessPage />;
    case 'gallery':
      return <GalleryPage />;
    case 'contact':
      return <ContactPage preselectedService={route.preselectedService} />;
    case 'enquire':
      return <EnquirePage />;
  }
}

export default function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen flex flex-col bg-[#0B0B0A] text-[#F3F1EC]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[#D94E2A] focus:text-[#F3F1EC] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          <Suspense
            fallback={
              <div className="min-h-[60vh] flex items-center justify-center font-mono text-xs uppercase tracking-[0.2em] text-[#A19E97]">
                Loading...
              </div>
            }
          >
            <PageView />
          </Suspense>
        </main>
        <Footer />
        <QuickContactDock />
      </div>
    </RouterProvider>
  );
}
