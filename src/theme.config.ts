
/**
 * Digital Banking Data Roadmap Theme Configuration
 * Centralized color mapping for phases, teams, and UI elements.
 */

export const THEME_CONFIG = {
  // Mapping for each roadmap phase
  phases: {
    now: {
      primary: 'bankino-orange',
      text: 'text-bankino-orange',
      border: 'border-bankino-orange/30',
      bg: 'bg-bankino-orange/10',
      shadow: 'shadow-bankino-orange/10'
    },
    next: {
      primary: 'primary-01',
      text: 'text-primary-01',
      border: 'border-secondary-04',
      bg: 'bg-secondary-05',
      shadow: 'shadow-md shadow-black/5'
    },
    later: {
      primary: 'secondary-02',
      text: 'text-secondary-02',
      border: 'border-secondary-03/50',
      bg: 'bg-white',
      shadow: 'shadow-sm'
    }
  },

  // Team-specific accent colors
  teams: {
    platform: 'orange',
    analytics: 'dark',
    ml: 'orange'
  },

  // Semantic color groups from index.css
  palette: {
    brand: '#FF8C22',
    dark: '#1D1D1B',
    text: '#4A4A48',
    muted: '#7F838E',
    border: '#E2E4E7',
    surface: '#F8F9F9'
  }
};
