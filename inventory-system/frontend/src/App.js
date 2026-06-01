import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Toaster } from 'react-hot-toast';
import { AppProvider } from './context/AppContext';
import Layout from './components/layout/Layout';
import AppRoutes from './routes/AppRoutes';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#00e5ff', light: '#6effff', dark: '#00b2cc' },
    secondary: { main: '#ff6d00', light: '#ff9e40', dark: '#c43c00' },
    background: { default: '#020c18', paper: '#061220' },
    text: { primary: '#ffffff', secondary: '#90caf9' },
    divider: 'rgba(0, 229, 255, 0.12)',
  },
  typography: {
    fontFamily: '"Inter", "Roboto", sans-serif',
    h4: { fontWeight: 700, color: '#00e5ff' },
    h5: { fontWeight: 700, color: '#00e5ff' },
    h6: { fontWeight: 600, color: '#e0f7fa' },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          background: 'linear-gradient(135deg, #020c18 0%, #030f20 50%, #020c18 100%)',
          minHeight: '100vh',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: '8px',
          boxShadow: '0 0 12px rgba(0, 229, 255, 0.3)',
          '&:hover': {
            boxShadow: '0 0 24px rgba(0, 229, 255, 0.7)',
            transform: 'translateY(-1px)',
          },
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #00b2cc, #00e5ff)',
          color: '#020c18',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'linear-gradient(135deg, #061220 0%, #040e1a 100%)',
          border: '1px solid rgba(0, 229, 255, 0.15)',
          boxShadow: '0 0 25px rgba(0, 229, 255, 0.08), inset 0 1px 0 rgba(0, 229, 255, 0.1)',
          borderRadius: '12px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'linear-gradient(135deg, #061220 0%, #040e1a 100%)',
          border: '1px solid rgba(0, 229, 255, 0.2)',
          boxShadow: '0 0 30px rgba(0, 229, 255, 0.1)',
          borderRadius: '12px',
          transition: 'all 0.3s ease',
          '&:hover': {
            boxShadow: '0 0 40px rgba(0, 229, 255, 0.25)',
            border: '1px solid rgba(0, 229, 255, 0.4)',
            transform: 'translateY(-2px)',
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: '1px solid rgba(0, 229, 255, 0.08)',
          color: '#e0f7fa',
        },
        head: {
          color: '#00e5ff',
          fontWeight: 700,
          background: 'rgba(0, 229, 255, 0.05)',
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          '&:hover': {
            background: 'rgba(0, 229, 255, 0.05) !important',
          },
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          background: 'linear-gradient(180deg, #030f20 0%, #020c18 100%)',
          borderRight: '1px solid rgba(0, 229, 255, 0.15)',
          boxShadow: '4px 0 20px rgba(0, 229, 255, 0.1)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(90deg, #030f20 0%, #041525 100%)',
          borderBottom: '1px solid rgba(0, 229, 255, 0.15)',
          boxShadow: '0 2px 20px rgba(0, 229, 255, 0.1)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            '& fieldset': { borderColor: 'rgba(0, 229, 255, 0.3)' },
            '&:hover fieldset': { borderColor: 'rgba(0, 229, 255, 0.6)' },
            '&.Mui-focused fieldset': { borderColor: '#00e5ff', boxShadow: '0 0 8px rgba(0, 229, 255, 0.4)' },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderColor: 'rgba(0, 229, 255, 0.3)',
          '&:hover': { boxShadow: '0 0 8px rgba(0, 229, 255, 0.4)' },
        },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          margin: '2px 8px',
          '&.Mui-selected': {
            background: 'linear-gradient(135deg, rgba(0,229,255,0.15), rgba(0,229,255,0.05))',
            borderLeft: '3px solid #00e5ff',
            boxShadow: '0 0 15px rgba(0, 229, 255, 0.15)',
          },
          '&:hover': {
            background: 'rgba(0, 229, 255, 0.08)',
          },
        },
      },
    },
  },
});

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <AppProvider>
          <Layout>
            <AppRoutes />
          </Layout>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: '#061220',
                color: '#00e5ff',
                border: '1px solid rgba(0, 229, 255, 0.3)',
                boxShadow: '0 0 15px rgba(0, 229, 255, 0.2)',
              },
            }}
          />
        </AppProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}