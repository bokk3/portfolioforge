import { Hero } from './Hero';
import { ProjectGrid } from './ProjectGrid';
import { About } from './About';
import type { Component } from '@/lib/types';

const componentMap: Record<string, React.ComponentType<{ component: Component }>> = {
  hero: Hero,
  'project-grid': ProjectGrid,
  about: About,
};

export function renderComponent(component: Component) {
  const Component = componentMap[component.type];
  if (!Component) {
    return (
      <div className="p-8 text-center text-gray-500">
        Component type "{component.type}" not found
      </div>
    );
  }
  return <Component key={component.id} component={component} />;
}

export { Hero, ProjectGrid, About };

