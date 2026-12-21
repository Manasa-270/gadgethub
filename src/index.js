import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import App from './App';
import './styles.css';
import './design-system.css';

const theme = createTheme({
  palette: { primary: { main: '#c9a96a' }, secondary: { main: '#9b783f' }, background: { default: '#f8f7f3' }, text: { primary: '#102a43', secondary: '#657384' } },
  typography: {
    fontFamily: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: { fontSize: 'clamp(2rem, 4.3vw, 3.35rem)', lineHeight: 1.08, fontWeight: 780, letterSpacing: '-0.05em' },
    h2: { fontSize: 'clamp(1.45rem, 2.5vw, 1.9rem)', lineHeight: 1.2, fontWeight: 750, letterSpacing: '-0.035em' },
    h3: { fontSize: '1.25rem', lineHeight: 1.3, fontWeight: 750 },
    h4: { fontSize: '1.125rem', lineHeight: 1.35, fontWeight: 700 },
    h5: { fontSize: '1.0625rem', lineHeight: 1.4, fontWeight: 700 },
    h6: { fontSize: '1.0625rem', lineHeight: 1.4, fontWeight: 700 },
    body1: { fontSize: '0.9375rem', lineHeight: 1.6 },
    body2: { fontSize: '0.875rem', lineHeight: 1.5 },
    button: { fontSize: '0.9375rem', lineHeight: 1.35, textTransform: 'none', fontWeight: 700 },
    caption: { fontSize: '0.8125rem', lineHeight: 1.4 }
  },
  shape: { borderRadius: 10 }
});
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<React.StrictMode><ThemeProvider theme={theme}><CssBaseline /><BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><App /></BrowserRouter></ThemeProvider></React.StrictMode>);
