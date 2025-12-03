// Portfolio Types
export type PersonalityStyle = 
  | 'minimal' 
  | 'maximal' 
  | 'playful' 
  | 'serious' 
  | 'tech' 
  | 'creative' 
  | 'corporate' 
  | 'artistic';

export interface ColorPalette {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  foreground: string;
  muted: string;
}

export interface PersonalityProfile {
  styles: PersonalityStyle[];
  colorPalette: ColorPalette;
  layout: 'grid' | 'timeline' | 'masonry' | 'carousel';
  animations: 'subtle' | 'moderate' | 'bold';
  typography: 'serif' | 'sans-serif' | 'mono' | 'display';
}

// Component Types
export type ComponentType = 
  | 'hero'
  | 'about'
  | 'project-grid'
  | 'project-detail'
  | 'timeline'
  | 'skills'
  | 'testimonials'
  | 'contact'
  | 'blog'
  | '3d-showcase';

export interface Component {
  id: string;
  type: ComponentType;
  order: number;
  props: Record<string, any>;
  styles?: Record<string, any>;
}

// Project Types
export interface Project {
  id: string;
  title: string;
  description: string;
  image?: string;
  tags: string[];
  link?: string;
  github?: string;
  featured: boolean;
  date: string;
}

// Portfolio Configuration
export interface PortfolioConfig {
  id: string;
  name: string;
  domain?: string;
  personality: PersonalityProfile;
  components: Component[];
  projects: Project[];
  personalInfo: {
    name: string;
    title: string;
    bio: string;
    email: string;
    location?: string;
    avatar?: string;
    social?: {
      github?: string;
      twitter?: string;
      linkedin?: string;
      website?: string;
    };
  };
  settings: {
    seo: {
      title: string;
      description: string;
      keywords: string[];
    };
    analytics?: string;
    customDomain?: string;
  };
  createdAt: string;
  updatedAt: string;
}

