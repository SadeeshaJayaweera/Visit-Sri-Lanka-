import React, { useEffect } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { ScrollToTop } from './ScrollToTop';

interface LayoutProps {
  activeNav?: string;
  title?: string;
  description?: string;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  activeNav = '',
  title = 'Discover the Wonder of Sri Lanka | Official Tourism & Travel Discovery Platform',
  description = 'Explore all 9 provinces, 25 districts, and over 150 curated tourist destinations across Sri Lanka.',
  children,
}) => {
  useEffect(() => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
    window.scrollTo(0, 0);
  }, [title, description]);

  return (
    <div className="sl-platform-body">
      <Header activeNav={activeNav} />
      <main>{children}</main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};
