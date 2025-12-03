import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { PersonalityStyle, ColorPalette } from '@/lib/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Generate color palette based on personality
export function generateColorPalette(styles: PersonalityStyle[]): ColorPalette {
  const palettes: Record<string, ColorPalette> = {
    minimal: {
      primary: '#000000',
      secondary: '#666666',
      accent: '#000000',
      background: '#FFFFFF',
      foreground: '#000000',
      muted: '#F5F5F5',
    },
    maximal: {
      primary: '#FF006E',
      secondary: '#8338EC',
      accent: '#3A86FF',
      background: '#FFFFFF',
      foreground: '#000000',
      muted: '#FFE5F1',
    },
    playful: {
      primary: '#FF6B6B',
      secondary: '#4ECDC4',
      accent: '#FFE66D',
      background: '#FFFFFF',
      foreground: '#2C3E50',
      muted: '#FFF5E6',
    },
    serious: {
      primary: '#1A1A1A',
      secondary: '#4A4A4A',
      accent: '#0066CC',
      background: '#FFFFFF',
      foreground: '#1A1A1A',
      muted: '#F8F8F8',
    },
    tech: {
      primary: '#00D9FF',
      secondary: '#7B2CBF',
      accent: '#FF006E',
      background: '#0A0A0A',
      foreground: '#FFFFFF',
      muted: '#1A1A1A',
    },
    creative: {
      primary: '#FF6B9D',
      secondary: '#C44569',
      accent: '#F8B500',
      background: '#FFFFFF',
      foreground: '#2C2C2C',
      muted: '#FFF0F5',
    },
    corporate: {
      primary: '#1E3A8A',
      secondary: '#3B82F6',
      accent: '#10B981',
      background: '#FFFFFF',
      foreground: '#111827',
      muted: '#F3F4F6',
    },
    artistic: {
      primary: '#8B5CF6',
      secondary: '#EC4899',
      accent: '#F59E0B',
      background: '#FFFFFF',
      foreground: '#1F2937',
      muted: '#F3E8FF',
    },
  };

  // Use first style or default to minimal
  const style = styles[0] || 'minimal';
  return palettes[style] || palettes.minimal;
}

// Generate layout based on personality
export function generateLayout(styles: PersonalityStyle[]): 'grid' | 'timeline' | 'masonry' | 'carousel' {
  if (styles.includes('minimal')) return 'grid';
  if (styles.includes('playful')) return 'carousel';
  if (styles.includes('serious')) return 'timeline';
  if (styles.includes('creative')) return 'masonry';
  return 'grid';
}

// Generate animations preference
export function generateAnimations(styles: PersonalityStyle[]): 'subtle' | 'moderate' | 'bold' {
  if (styles.includes('minimal') || styles.includes('serious')) return 'subtle';
  if (styles.includes('maximal') || styles.includes('playful')) return 'bold';
  return 'moderate';
}

// Generate typography preference
export function generateTypography(styles: PersonalityStyle[]): 'serif' | 'sans-serif' | 'mono' | 'display' {
  if (styles.includes('tech')) return 'mono';
  if (styles.includes('creative') || styles.includes('artistic')) return 'display';
  if (styles.includes('corporate')) return 'serif';
  return 'sans-serif';
}

