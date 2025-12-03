'use client';

import type { Component } from '@/lib/types';
import { usePortfolioStore } from '@/lib/stores/portfolioStore';

interface HeroProps {
  component: Component;
}

export function Hero({ component }: HeroProps) {
  const { currentPortfolio } = usePortfolioStore();
  const { name, title, bio } = currentPortfolio?.personalInfo || {};
  const palette = currentPortfolio?.personality.colorPalette;

  return (
    <section
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        backgroundColor: palette?.background,
        color: palette?.foreground,
      }}
    >
      <div className="max-w-4xl mx-auto text-center">
        <h1
          className="text-6xl md:text-8xl font-bold mb-6"
          style={{ color: palette?.primary }}
        >
          {name || 'Your Name'}
        </h1>
        <h2
          className="text-2xl md:text-4xl mb-8"
          style={{ color: palette?.secondary }}
        >
          {title || 'Your Title'}
        </h2>
        <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-80">
          {bio || 'Add your bio in the settings'}
        </p>
      </div>
    </section>
  );
}

