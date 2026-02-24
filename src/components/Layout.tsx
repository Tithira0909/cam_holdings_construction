import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { Chatbot } from './Chatbot';
import { useSmoothScroll } from '@/src/hooks/useSmoothScroll';

export function Layout({ children }: { children: React.ReactNode }) {
  useSmoothScroll();

  return (
    <div className="min-h-screen bg-white dark:bg-black transition-colors duration-300 selection:bg-gold selection:text-white">
      <Header />
      <main>{children}</main>
      <Footer />
      <Chatbot />
    </div>
  );
}
