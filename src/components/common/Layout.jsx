import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Box, Toolbar } from '@mui/material';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const DRAWER_WIDTH = 260;
const COLLAPSED_WIDTH = 72;

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Sidebar mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Navbar onMenuToggle={() => setMobileOpen(true)} drawerWidth={DRAWER_WIDTH} />
        <Toolbar />
        <Box sx={{ flex: 1, p: { xs: 2, sm: 3 }, maxWidth: '100%' }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
