'use client';

import type { Component } from '@/lib/types';
import { usePortfolioStore } from '@/lib/stores/portfolioStore';

interface AboutProps {
  component: Component;
}

export function About({ component }: AboutProps) {
  const { currentPortfolio } = usePortfolioStore();
  const { name, bio, email, location } = currentPortfolio?.personalInfo || {};
  const palette = currentPortfolio?.personality.colorPalette;

  return (
    <section
      className="py-20 px-4"
      style={{ backgroundColor: palette?.background }}
    >
      <div className="max-w-4xl mx-auto">
        <h2
          className="text-4xl font-bold mb-8"
          style={{ color: palette?.primary }}
        >
          About
        </h2>
        <div className="prose prose-lg max-w-none">
          <p className="text-lg leading-relaxed opacity-90 mb-6">
            {bio || 'Add your bio in the settings'}
          </p>
          <div className="space-y-2">
            {email && (
              <p>
                <strong>Email:</strong> {email}
              </p>
            )}
            {location && (
              <p>
                <strong>Location:</strong> {location}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

