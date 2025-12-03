'use client';

import type { Component } from '@/lib/types';
import { usePortfolioStore } from '@/lib/stores/portfolioStore';
import Image from 'next/image';

interface ProjectGridProps {
  component: Component;
}

export function ProjectGrid({ component }: ProjectGridProps) {
  const { currentPortfolio } = usePortfolioStore();
  const projects = currentPortfolio?.projects || [];
  const palette = currentPortfolio?.personality.colorPalette;

  if (projects.length === 0) {
    return (
      <section
        className="py-20 px-4"
        style={{ backgroundColor: palette?.background }}
      >
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-lg opacity-60">No projects yet. Add some projects to see them here.</p>
        </div>
      </section>
    );
  }

  return (
    <section
      className="py-20 px-4"
      style={{ backgroundColor: palette?.background }}
    >
      <div className="max-w-6xl mx-auto">
        <h2
          className="text-4xl font-bold mb-12 text-center"
          style={{ color: palette?.primary }}
        >
          Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              style={{ backgroundColor: palette?.muted }}
            >
              {project.image && (
                <div className="relative h-48 w-full">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <div className="p-6">
                <h3
                  className="text-xl font-semibold mb-2"
                  style={{ color: palette?.primary }}
                >
                  {project.title}
                </h3>
                <p className="text-sm opacity-70 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs rounded"
                      style={{
                        backgroundColor: palette?.accent,
                        color: palette?.background,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

