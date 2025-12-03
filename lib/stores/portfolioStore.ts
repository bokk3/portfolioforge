import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { PortfolioConfig, Component, Project, PersonalityStyle, PersonalityProfile } from '@/lib/types';
import { generateId, generateColorPalette, generateLayout, generateAnimations, generateTypography } from '@/lib/utils';

interface PortfolioState {
  currentPortfolio: PortfolioConfig | null;
  portfolios: PortfolioConfig[];
}

interface PortfolioActions {
  // Portfolio CRUD
  createPortfolio: (name: string, personality: PersonalityStyle[]) => void;
  updatePortfolio: (id: string, updates: Partial<PortfolioConfig>) => void;
  deletePortfolio: (id: string) => void;
  setCurrentPortfolio: (id: string | null) => void;
  getPortfolio: (id: string) => PortfolioConfig | undefined;
  
  // Components
  addComponent: (type: Component['type'], props?: Record<string, any>) => void;
  updateComponent: (id: string, updates: Partial<Component>) => void;
  deleteComponent: (id: string) => void;
  reorderComponents: (startIndex: number, endIndex: number) => void;
  
  // Projects
  addProject: (project: Omit<Project, 'id' | 'date'>) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  
  // Personality
  updatePersonality: (styles: PersonalityStyle[]) => void;
}

const createPersonalityProfile = (styles: PersonalityStyle[]): PersonalityProfile => ({
  styles,
  colorPalette: generateColorPalette(styles),
  layout: generateLayout(styles),
  animations: generateAnimations(styles),
  typography: generateTypography(styles),
});

export const usePortfolioStore = create<PortfolioState & PortfolioActions>()(
  persist(
    (set, get) => ({
      currentPortfolio: null,
      portfolios: [],

      createPortfolio: (name, personality) => {
        const now = new Date().toISOString();
        const profile = createPersonalityProfile(personality);
        
        const portfolio: PortfolioConfig = {
          id: generateId(),
          name,
          personality: profile,
          components: [],
          projects: [],
          personalInfo: {
            name: '',
            title: '',
            bio: '',
            email: '',
          },
          settings: {
            seo: {
              title: name,
              description: '',
              keywords: [],
            },
          },
          createdAt: now,
          updatedAt: now,
        };

        set((state) => ({
          portfolios: [...state.portfolios, portfolio],
          currentPortfolio: portfolio,
        }));
      },

      updatePortfolio: (id, updates) => {
        set((state) => ({
          portfolios: state.portfolios.map((p) =>
            p.id === id
              ? { ...p, ...updates, updatedAt: new Date().toISOString() }
              : p
          ),
          currentPortfolio:
            state.currentPortfolio?.id === id
              ? { ...state.currentPortfolio, ...updates, updatedAt: new Date().toISOString() }
              : state.currentPortfolio,
        }));
      },

      deletePortfolio: (id) => {
        set((state) => ({
          portfolios: state.portfolios.filter((p) => p.id !== id),
          currentPortfolio:
            state.currentPortfolio?.id === id ? null : state.currentPortfolio,
        }));
      },

      setCurrentPortfolio: (id) => {
        if (!id) {
          set({ currentPortfolio: null });
          return;
        }
        const portfolio = get().portfolios.find((p) => p.id === id);
        set({ currentPortfolio: portfolio || null });
      },

      getPortfolio: (id) => {
        return get().portfolios.find((p) => p.id === id);
      },

      addComponent: (type, props = {}) => {
        const portfolio = get().currentPortfolio;
        if (!portfolio) return;

        const component: Component = {
          id: generateId(),
          type,
          order: portfolio.components.length,
          props,
        };

        get().updatePortfolio(portfolio.id, {
          components: [...portfolio.components, component],
        });
      },

      updateComponent: (id, updates) => {
        const portfolio = get().currentPortfolio;
        if (!portfolio) return;

        const updatedComponents = portfolio.components.map((c) =>
          c.id === id ? { ...c, ...updates } : c
        );

        get().updatePortfolio(portfolio.id, { components: updatedComponents });
      },

      deleteComponent: (id) => {
        const portfolio = get().currentPortfolio;
        if (!portfolio) return;

        const updatedComponents = portfolio.components
          .filter((c) => c.id !== id)
          .map((c, index) => ({ ...c, order: index }));

        get().updatePortfolio(portfolio.id, { components: updatedComponents });
      },

      reorderComponents: (startIndex, endIndex) => {
        const portfolio = get().currentPortfolio;
        if (!portfolio) return;

        const components = [...portfolio.components];
        const [removed] = components.splice(startIndex, 1);
        components.splice(endIndex, 0, removed);

        const reordered = components.map((c, index) => ({
          ...c,
          order: index,
        }));

        get().updatePortfolio(portfolio.id, { components: reordered });
      },

      addProject: (projectData) => {
        const portfolio = get().currentPortfolio;
        if (!portfolio) return;

        const project: Project = {
          ...projectData,
          id: generateId(),
          date: new Date().toISOString(),
        };

        get().updatePortfolio(portfolio.id, {
          projects: [...portfolio.projects, project],
        });
      },

      updateProject: (id, updates) => {
        const portfolio = get().currentPortfolio;
        if (!portfolio) return;

        const updatedProjects = portfolio.projects.map((p) =>
          p.id === id ? { ...p, ...updates } : p
        );

        get().updatePortfolio(portfolio.id, { projects: updatedProjects });
      },

      deleteProject: (id) => {
        const portfolio = get().currentPortfolio;
        if (!portfolio) return;

        const updatedProjects = portfolio.projects.filter((p) => p.id !== id);
        get().updatePortfolio(portfolio.id, { projects: updatedProjects });
      },

      updatePersonality: (styles) => {
        const portfolio = get().currentPortfolio;
        if (!portfolio) return;

        const profile = createPersonalityProfile(styles);
        get().updatePortfolio(portfolio.id, { personality: profile });
      },
    }),
    {
      name: 'portfolioforge-storage',
    }
  )
);

