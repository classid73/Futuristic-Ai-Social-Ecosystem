import { createTheme, alpha } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    glass: {
      light: string;
      medium: string;
      dark: string;
      border: string;
    };
    glow: {
      primary: string;
      secondary: string;
      success: string;
    };
  }
  interface PaletteOptions {
    glass?: {
      light?: string;
      medium?: string;
      dark?: string;
      border?: string;
    };
    glow?: {
      primary?: string;
      secondary?: string;
      success?: string;
    };
  }
}

const darkPalette = {
  mode: 'dark' as const,
  primary: { main: '#6C63FF', light: '#8B85FF', dark: '#4A42D4', contrastText: '#fff' },
  secondary: { main: '#FF6B9D', light: '#FF8FB5', dark: '#D44A7A', contrastText: '#fff' },
  success: { main: '#00E5A0', light: '#33EBB5', dark: '#00B880', contrastText: '#000' },
  warning: { main: '#FFB800', light: '#FFC933', dark: '#CC9200', contrastText: '#000' },
  error: { main: '#FF4D6A', light: '#FF7087', dark: '#CC3D55', contrastText: '#fff' },
  info: { main: '#00C9FF', light: '#33D4FF', dark: '#00A0CC', contrastText: '#000' },
  background: { default: '#050510', paper: '#0D0D1A' },
  text: { primary: '#F0F0FF', secondary: '#8888AA', disabled: '#4A4A6A' },
  divider: 'rgba(108,99,255,0.12)',
  glass: {
    light: 'rgba(255,255,255,0.04)',
    medium: 'rgba(255,255,255,0.08)',
    dark: 'rgba(0,0,0,0.4)',
    border: 'rgba(255,255,255,0.08)',
  },
  glow: {
    primary: 'rgba(108,99,255,0.4)',
    secondary: 'rgba(255,107,157,0.4)',
    success: 'rgba(0,229,160,0.4)',
  },
};

const lightPalette = {
  mode: 'light' as const,
  primary: { main: '#6C63FF', light: '#8B85FF', dark: '#4A42D4', contrastText: '#fff' },
  secondary: { main: '#FF6B9D', light: '#FF8FB5', dark: '#D44A7A', contrastText: '#fff' },
  success: { main: '#00C880', light: '#33D499', dark: '#009960', contrastText: '#fff' },
  warning: { main: '#FFB800', light: '#FFC933', dark: '#CC9200', contrastText: '#000' },
  error: { main: '#FF4D6A', light: '#FF7087', dark: '#CC3D55', contrastText: '#fff' },
  info: { main: '#0097CC', light: '#33ABD6', dark: '#007AA3', contrastText: '#fff' },
  background: { default: '#F0F0FA', paper: '#FFFFFF' },
  text: { primary: '#0A0A1F', secondary: '#5A5A7A', disabled: '#AAAACC' },
  divider: 'rgba(108,99,255,0.1)',
  glass: {
    light: 'rgba(255,255,255,0.7)',
    medium: 'rgba(255,255,255,0.85)',
    dark: 'rgba(240,240,250,0.6)',
    border: 'rgba(108,99,255,0.12)',
  },
  glow: {
    primary: 'rgba(108,99,255,0.2)',
    secondary: 'rgba(255,107,157,0.2)',
    success: 'rgba(0,200,128,0.2)',
  },
};

export const getTheme = (mode: 'dark' | 'light') => {
  const palette = mode === 'dark' ? darkPalette : lightPalette;

  return createTheme({
    palette,
    typography: {
      fontFamily: '"Space Grotesk", "Inter", -apple-system, sans-serif',
      h1: { fontWeight: 800, letterSpacing: '-0.02em' },
      h2: { fontWeight: 700, letterSpacing: '-0.015em' },
      h3: { fontWeight: 700, letterSpacing: '-0.01em' },
      h4: { fontWeight: 600, letterSpacing: '-0.01em' },
      h5: { fontWeight: 600 },
      h6: { fontWeight: 600 },
      body1: { fontFamily: '"Inter", sans-serif', fontSize: '0.9375rem', lineHeight: 1.6 },
      body2: { fontFamily: '"Inter", sans-serif', fontSize: '0.875rem', lineHeight: 1.5 },
      caption: { fontFamily: '"Inter", sans-serif', fontSize: '0.75rem' },
      button: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: 600, textTransform: 'none', letterSpacing: '0.01em' },
    },
    shape: { borderRadius: 16 },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          '*': { boxSizing: 'border-box', scrollbarWidth: 'thin', scrollbarColor: mode === 'dark' ? '#6C63FF33 transparent' : '#6C63FF22 transparent' },
          '*::-webkit-scrollbar': { width: '4px', height: '4px' },
          '*::-webkit-scrollbar-track': { background: 'transparent' },
          '*::-webkit-scrollbar-thumb': { background: mode === 'dark' ? '#6C63FF44' : '#6C63FF33', borderRadius: '8px' },
          'html, body': { height: '100%', overflowX: 'hidden' },
          body: {
            background: mode === 'dark'
              ? 'linear-gradient(135deg, #050510 0%, #0A0A1F 50%, #0D0820 100%)'
              : 'linear-gradient(135deg, #F0F0FA 0%, #E8E8F8 50%, #EEE8FF 100%)',
            backgroundAttachment: 'fixed',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            backdropFilter: 'blur(20px)',
            background: mode === 'dark'
              ? 'rgba(13,13,26,0.7)'
              : 'rgba(255,255,255,0.75)',
            border: `1px solid ${palette.glass.border}`,
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backdropFilter: 'blur(20px)',
            background: mode === 'dark'
              ? 'linear-gradient(135deg, rgba(13,13,26,0.8) 0%, rgba(20,10,40,0.6) 100%)'
              : 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(240,240,255,0.7) 100%)',
            border: `1px solid ${palette.glass.border}`,
            transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: `0 20px 60px ${palette.glow.primary}`,
              borderColor: alpha(palette.primary.main, 0.3),
            },
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: '12px',
            padding: '10px 24px',
            transition: 'all 0.25s cubic-bezier(0.4,0,0.2,1)',
            '&:hover': { transform: 'translateY(-1px)' },
            '&:active': { transform: 'translateY(0px)' },
          },
          contained: {
            background: 'linear-gradient(135deg, #6C63FF, #8B85FF)',
            boxShadow: '0 4px 20px rgba(108,99,255,0.35)',
            '&:hover': {
              background: 'linear-gradient(135deg, #5A52E0, #7A74E8)',
              boxShadow: '0 8px 30px rgba(108,99,255,0.5)',
            },
          },
          outlined: {
            borderColor: alpha(palette.primary.main, 0.4),
            backdropFilter: 'blur(10px)',
            background: alpha(palette.primary.main, 0.05),
            '&:hover': {
              background: alpha(palette.primary.main, 0.1),
              borderColor: palette.primary.main,
            },
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              backdropFilter: 'blur(10px)',
              background: mode === 'dark' ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.8)',
              borderRadius: '12px',
              transition: 'all 0.25s ease',
              '& fieldset': { borderColor: palette.glass.border },
              '&:hover fieldset': { borderColor: alpha(palette.primary.main, 0.4) },
              '&.Mui-focused fieldset': {
                borderColor: palette.primary.main,
                boxShadow: `0 0 0 3px ${alpha(palette.primary.main, 0.15)}`,
              },
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            backdropFilter: 'blur(10px)',
            fontFamily: '"Space Grotesk", sans-serif',
            fontWeight: 500,
          },
        },
      },
      MuiAvatar: {
        styleOverrides: {
          root: {
            border: `2px solid ${alpha(palette.primary.main, 0.4)}`,
            boxShadow: `0 0 12px ${alpha(palette.primary.main, 0.3)}`,
          },
        },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            backdropFilter: 'blur(10px)',
            background: mode === 'dark' ? 'rgba(13,13,26,0.95)' : 'rgba(255,255,255,0.95)',
            color: palette.text.primary,
            border: `1px solid ${palette.glass.border}`,
            borderRadius: '8px',
            fontSize: '0.8rem',
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            backdropFilter: 'blur(30px)',
            background: mode === 'dark' ? 'rgba(5,5,16,0.92)' : 'rgba(248,248,255,0.92)',
            border: 'none',
            borderRight: `1px solid ${palette.glass.border}`,
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            backdropFilter: 'blur(30px)',
            background: mode === 'dark' ? 'rgba(10,10,26,0.95)' : 'rgba(255,255,255,0.95)',
            border: `1px solid ${palette.glass.border}`,
          },
        },
      },
      MuiBadge: {
        styleOverrides: {
          badge: {
            background: 'linear-gradient(135deg, #FF6B9D, #FF4D6A)',
            boxShadow: '0 2px 8px rgba(255,107,157,0.5)',
          },
        },
      },
      MuiLinearProgress: {
        styleOverrides: {
          root: { borderRadius: '8px', overflow: 'hidden', height: '6px' },
          bar: { background: 'linear-gradient(90deg, #6C63FF, #FF6B9D)' },
        },
      },
      MuiTab: {
        styleOverrides: {
          root: {
            fontFamily: '"Space Grotesk", sans-serif',
            fontWeight: 600,
            textTransform: 'none',
            fontSize: '0.9rem',
          },
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: {
            borderRadius: '12px',
            margin: '2px 8px',
            transition: 'all 0.2s ease',
            '&:hover': {
              background: alpha(palette.primary.main, 0.1),
            },
            '&.Mui-selected': {
              background: `linear-gradient(135deg, ${alpha(palette.primary.main, 0.2)}, ${alpha(palette.secondary.main, 0.1)})`,
              '&:hover': { background: alpha(palette.primary.main, 0.25) },
            },
          },
        },
      },
    },
  });
};
