import { createTheme } from '@mui/material/styles';

const palette = {
  primary:   { main: '#FFB300', light: '#FFD54F', dark: '#FF8F00', contrastText: '#fff' },
  secondary: { main: '#29B6F6', light: '#81D4FA', dark: '#0288D1', contrastText: '#fff' },
  success:   { main: '#66BB6A', light: '#A5D6A7', dark: '#388E3C' },
  warning:   { main: '#FFA726', light: '#FFCC80', dark: '#F57C00' },
  error:     { main: '#EF5350', light: '#EF9A9A', dark: '#C62828' },
  info:      { main: '#26C6DA', light: '#80DEEA', dark: '#00838F' },
  orange:    { main: '#FF7043', light: '#FFAB91', dark: '#BF360C', contrastText: '#fff' },
  purple:    { main: '#AB47BC', light: '#CE93D8', dark: '#6A1B9A', contrastText: '#fff' },
  background: { default: '#F8F9FF', paper: '#FFFFFF' },
  text: { primary: '#2D3748', secondary: '#718096' },
};

const theme = createTheme({
  palette,
  typography: {
    fontFamily: '"Poppins", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 800, fontSize: '2.5rem' },
    h2: { fontWeight: 800, fontSize: '2rem' },
    h3: { fontWeight: 700, fontSize: '1.75rem' },
    h4: { fontWeight: 700, fontSize: '1.5rem' },
    h5: { fontWeight: 700, fontSize: '1.25rem' },
    h6: { fontWeight: 700, fontSize: '1rem' },
    subtitle1: { fontWeight: 600 },
    subtitle2: { fontWeight: 600 },
    button: { fontWeight: 700, textTransform: 'none' },
  },
  shape: { borderRadius: 16 },
  shadows: [
    'none',
    '0px 2px 8px rgba(0,0,0,0.08)',
    '0px 4px 16px rgba(0,0,0,0.10)',
    '0px 8px 24px rgba(0,0,0,0.12)',
    '0px 12px 32px rgba(0,0,0,0.14)',
    ...Array(20).fill('0px 16px 40px rgba(0,0,0,0.16)'),
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          padding: '10px 24px',
          fontSize: '0.9rem',
          boxShadow: 'none',
          '&:hover': { boxShadow: '0px 4px 16px rgba(0,0,0,0.15)' },
        },
        contained: { fontWeight: 700 },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          boxShadow: '0px 4px 20px rgba(0,0,0,0.08)',
          border: '1px solid rgba(0,0,0,0.04)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { borderRadius: 16 },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            '&:hover fieldset': { borderColor: palette.primary.main },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 8, fontWeight: 600 },
      },
    },
    MuiAvatar: {
      styleOverrides: {
        root: { fontWeight: 700 },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: { fontWeight: 700, backgroundColor: '#F8F9FF' },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: { borderRadius: 10, height: 8 },
        bar: { borderRadius: 10 },
      },
    },
  },
});

export const GRADE_COLORS = {
  'Pre-Nursery': '#FF7043',
  'Nursery': '#FFB300',
  'LKG': '#66BB6A',
  'UKG': '#29B6F6',
};

export const STATUS_COLORS = {
  present: '#66BB6A',
  absent: '#EF5350',
  late: '#FFA726',
  'half-day': '#29B6F6',
  holiday: '#AB47BC',
  'sick-leave': '#FF7043',
};

export default theme;
