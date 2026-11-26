import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ThemeProvider as MuiThemeProvider, createTheme, CssBaseline } from '@mui/material';

const ColorModeContext = createContext({
  mode: 'light',
  toggleColorMode: () => { },
});

export const useColorMode = () => useContext(ColorModeContext);

const createAppTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: mode === 'light' ? '#c94331' : '#f0ece6',
        dark: mode === 'light' ? '#a93425' : '#d8d2ca',
        light: mode === 'light' ? '#e07a69' : '#ffffff',
      },
      secondary: {
        main: mode === 'light' ? '#111827' : '#e2e8f0',
        dark: mode === 'light' ? '#020617' : '#94a3b8',
        light: mode === 'light' ? '#374151' : '#ffffff',
      },
      background: {
        default: mode === 'light' ? '#fafafa' : '#141415',
        paper: mode === 'light' ? '#ffffff' : '#19191b',
      },
      text: {
        primary: mode === 'light' ? '#1b1b1d' : '#ededed',
        secondary: mode === 'light' ? '#5f5f65' : '#a1a1a6',
      },
      success: { main: '#16a34a' },
      warning: { main: '#f59e0b' },
      error: { main: '#ef4444' },
      info: { main: '#3b82f6' },
      divider: mode === 'light' ? 'rgba(27,27,29,0.09)' : 'rgba(237,237,237,0.09)',
    },
    shape: {
      borderRadius: 12,
    },
    typography: {
      fontFamily: [
        'Inter',
        'system-ui',
        '-apple-system',
        'BlinkMacSystemFont',
        '"Segoe UI"',
        'sans-serif',
      ].join(','),
      h1: { fontWeight: 500, letterSpacing: '-0.03em' },
      h2: { fontWeight: 500, letterSpacing: '-0.03em' },
      h3: { fontWeight: 500, letterSpacing: '-0.02em' },
      h4: { fontWeight: 500, letterSpacing: '-0.02em' },
      h5: { fontWeight: 500, letterSpacing: '-0.01em' },
      h6: { fontWeight: 500, letterSpacing: '-0.01em' },
      subtitle1: { fontWeight: 500 },
      body2: { color: mode === 'light' ? '#5f5f65' : '#a1a1a6' },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            borderRadius: 9,
            fontWeight: 600,
            paddingInline: 16,
            paddingBlock: 8,
            fontSize: '0.9rem',
            boxShadow: 'none',
            transition: 'background-color 160ms cubic-bezier(0.22, 1, 0.36, 1), border-color 160ms cubic-bezier(0.22, 1, 0.36, 1), color 160ms cubic-bezier(0.22, 1, 0.36, 1), transform 160ms cubic-bezier(0.22, 1, 0.36, 1)',
            '&:focus-visible': {
              outline: `3px solid ${mode === 'light' ? 'rgba(201,67,49,0.28)' : 'rgba(240,236,230,0.28)'}`,
              outlineOffset: 2,
            },
          },
          containedPrimary: {
            backgroundColor: mode === 'light' ? '#c94331' : '#f0ece6',
            color: mode === 'light' ? '#ffffff' : '#1b1b1d',
            '&:hover': {
              backgroundColor: mode === 'light' ? '#a93425' : '#d8d2ca',
              boxShadow: 'none',
            },
            '&:active': {
              transform: 'scale(0.98)',
            },
          },
          outlined: {
            borderColor: mode === 'light' ? 'rgba(27,27,29,0.18)' : 'rgba(237,237,237,0.18)',
            color: mode === 'light' ? '#353538' : '#d8d8dc',
            '&:hover': {
              borderColor: mode === 'light' ? 'rgba(27,27,29,0.34)' : 'rgba(237,237,237,0.34)',
              backgroundColor: mode === 'light' ? '#f4f4f5' : '#232325',
            },
          },
          text: {
            '&:hover': {
              backgroundColor: mode === 'light' ? 'rgba(201,67,49,0.08)' : 'rgba(240,236,230,0.10)',
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: 14,
            backgroundImage: 'none',
            backgroundColor: mode === 'light' ? '#ffffff' : '#19191b',
            border: mode === 'light'
                ? '1px solid rgba(27,27,29,0.08)'
                : '1px solid rgba(237,237,237,0.09)',
            boxShadow: mode === 'light'
              ? '0 1px 2px rgba(27,27,29,0.04)'
              : 'none',
            transition: 'background-color 160ms cubic-bezier(0.22, 1, 0.36, 1), border-color 160ms cubic-bezier(0.22, 1, 0.36, 1)',
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            borderRight: mode === 'light' ? '1px solid rgba(27,27,29,0.08)' : '1px solid rgba(237,237,237,0.09)',
            backgroundColor: mode === 'light' ? '#ffffff' : '#0f0f10',
            color: mode === 'light' ? '#1b1b1d' : '#ededed',
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 14,
            border: mode === 'light'
              ? '1px solid rgba(27,27,29,0.08)'
              : '1px solid rgba(237,237,237,0.09)',
            boxShadow: mode === 'light'
              ? '0 1px 2px rgba(27,27,29,0.04)'
              : 'none',
            transition: 'background-color 160ms cubic-bezier(0.22, 1, 0.36, 1), border-color 160ms cubic-bezier(0.22, 1, 0.36, 1)',
          },
        },
      },
      MuiTableHead: {
        styleOverrides: {
          root: {
            backgroundColor: mode === 'light' ? '#f4f4f5' : '#232325',
            '& .MuiTableCell-head': {
              fontWeight: 600,
              fontSize: '0.8rem',
              textTransform: 'none',
              letterSpacing: 0,
              color: mode === 'light' ? '#5f5f65' : '#a1a1a6',
              borderBottom: mode === 'light' ? '1px solid rgba(27,27,29,0.08)' : '1px solid rgba(237,237,237,0.09)',
            },
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: {
            borderBottom: mode === 'light'
              ? '1px solid rgba(27,27,29,0.08)'
              : '1px solid rgba(237,237,237,0.09)',
            padding: '16px',
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            backgroundColor: mode === 'light' ? '#ffffff' : '#19191b',
            '& input:-webkit-autofill': {
              WebkitBoxShadow: mode === 'light'
                ? '0 0 0 1000px #ffffff inset'
                : '0 0 0 1000px #19191b inset',
              WebkitTextFillColor: mode === 'light' ? '#1b1b1d' : '#ededed',
            },
          },
          notchedOutline: {
            borderColor: mode === 'light' ? 'rgba(27,27,29,0.16)' : 'rgba(237,237,237,0.16)',
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontWeight: 500,
            fontSize: '0.8rem',
            borderRadius: 6,
          },
        },
      },
    },
  });

export const AppThemeProvider = ({ children }) => {
  const [mode, setMode] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    const stored = window.localStorage.getItem('app-theme-mode');
    if (stored === 'light' || stored === 'dark') return stored;
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem('app-theme-mode', mode);
    document.body.dataset.theme = mode;
  }, [mode]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.removeItem('app-theme-variant');
  }, []);

  const colorMode = useMemo(
    () => ({
      mode,
      toggleColorMode: () => {
        setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
      },
    }),
    [mode]
  );

  const theme = useMemo(() => createAppTheme(mode), [mode]);

  return (
    <ColorModeContext.Provider value={colorMode}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ColorModeContext.Provider>
  );
};
