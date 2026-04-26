import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

export default function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', gap: 2, bgcolor: 'background.default' }}>
      <Box sx={{ position: 'relative', display: 'inline-flex' }}>
        <CircularProgress size={64} thickness={4} sx={{ color: 'primary.main' }} />
        <CircularProgress size={64} thickness={4} variant="determinate" value={100}
          sx={{ color: 'secondary.light', position: 'absolute', left: 0, opacity: 0.3 }} />
      </Box>
      <Typography variant="h6" color="primary.main" fontWeight={700}>{message}</Typography>
      <Typography variant="body2" color="text.secondary">Little Millennium ERP</Typography>
    </Box>
  );
}
