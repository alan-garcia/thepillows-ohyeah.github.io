import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  typography: {
    fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', sans-serif",
    button: {
      textTransform: 'none',
    },
  },
  palette: {
    primary: {
      main: '#ffbc09',
      contrastText: '#404040',
    },
    secondary: {
      main: '#404040',
    },
    background: {
      default: '#fff'
    },
  },
  shape: {
    borderRadius: 14,
  },
});
