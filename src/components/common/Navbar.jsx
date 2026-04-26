import React, { useState } from 'react';
import {
  AppBar, Toolbar, Typography, IconButton, Avatar, Menu, MenuItem,
  Box, Badge, Divider, Tooltip, ListItemIcon, Chip,
} from '@mui/material';
import {
  Menu as MenuIcon, Notifications, Logout, Settings, Person,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import smallLogo from '@assets/images/smalllogo.png';

export default function Navbar({ onMenuToggle, drawerWidth = 260 }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const [notifAnchor, setNotifAnchor] = useState(null);

  const handleLogout = async () => {
    setAnchorEl(null);
    await logout();
    navigate('/login');
  };

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return '🌅 Good Morning';
    if (h < 17) return '☀️ Good Afternoon';
    return '🌙 Good Evening';
  };

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        width: { md: `calc(100% - ${drawerWidth}px)` },
        ml: { md: `${drawerWidth}px` },
        bgcolor: 'white',
        borderBottom: '1px solid rgba(0,0,0,0.06)',
        color: 'text.primary',
        transition: 'width 0.2s ease, margin 0.2s ease',
      }}
    >
      <Toolbar sx={{ px: { xs: 2, sm: 3 } }}>
        {/* Mobile: hamburger + small logo */}
        <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', gap: 1, mr: 2 }}>
          <IconButton edge="start" onClick={onMenuToggle}>
            <MenuIcon />
          </IconButton>
          <Box
            component="img"
            src={smallLogo}
            alt="LM"
            sx={{ height: 32, objectFit: 'contain' }}
          />
        </Box>

        {/* Greeting */}
        <Box sx={{ flex: 1 }}>
          <Typography
            variant="body1"
            fontWeight={600}
            color="text.primary"
            sx={{ fontFamily: 'Poppins', lineHeight: 1.3 }}
          >
            {greeting()}, {user?.firstName}! 👋
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ fontFamily: 'Poppins' }}>
            {new Date().toLocaleDateString('en-IN', {
              weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
            })}
          </Typography>
        </Box>

        {/* Actions */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Tooltip title="Notifications">
            <IconButton onClick={(e) => setNotifAnchor(e.currentTarget)}>
              <Badge badgeContent={3} color="error">
                <Notifications />
              </Badge>
            </IconButton>
          </Tooltip>

          <Tooltip title="Profile">
            <IconButton onClick={(e) => setAnchorEl(e.currentTarget)} sx={{ ml: 0.5 }}>
              <Avatar sx={{ width: 36, height: 36, bgcolor: 'primary.main', fontSize: '0.8rem', fontFamily: 'Poppins' }}>
                {user?.firstName?.[0]}{user?.lastName?.[0]}
              </Avatar>
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>

      {/* Profile menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        PaperProps={{ sx: { minWidth: 210, mt: 1, borderRadius: 3, fontFamily: 'Poppins' } }}
      >
        <Box sx={{ px: 2, py: 1.5 }}>
          <Typography variant="subtitle2" fontWeight={700} sx={{ fontFamily: 'Poppins' }}>
            {user?.firstName} {user?.lastName}
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ fontFamily: 'Poppins' }}>
            {user?.email}
          </Typography>
        </Box>
        <Divider />
        <MenuItem onClick={() => { navigate('/profile'); setAnchorEl(null); }}>
          <ListItemIcon><Person fontSize="small" /></ListItemIcon>My Profile
        </MenuItem>
        <MenuItem onClick={() => { navigate('/settings'); setAnchorEl(null); }}>
          <ListItemIcon><Settings fontSize="small" /></ListItemIcon>Settings
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
          <ListItemIcon><Logout fontSize="small" sx={{ color: 'error.main' }} /></ListItemIcon>Logout
        </MenuItem>
      </Menu>

      {/* Notifications menu */}
      <Menu
        anchorEl={notifAnchor}
        open={Boolean(notifAnchor)}
        onClose={() => setNotifAnchor(null)}
        PaperProps={{ sx: { minWidth: 320, mt: 1, borderRadius: 3 } }}
      >
        <Box sx={{ px: 2, py: 1.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="subtitle1" fontWeight={700} sx={{ fontFamily: 'Poppins' }}>
            Notifications
          </Typography>
          <Chip label="3 new" size="small" color="error" />
        </Box>
        <Divider />
        {[
          { title: 'Attendance marked',  msg: "Today's attendance has been submitted",         time: '2 min ago', color: '#E8F5E9' },
          { title: 'New report ready',   msg: 'Weekly progress report for Aarav is ready',     time: '1 hr ago',  color: '#E3F2FD' },
          { title: 'Fee reminder',       msg: 'Invoice INV-2024-001 is due in 3 days',         time: '2 hr ago',  color: '#FFF3E0' },
        ].map((n, i) => (
          <MenuItem key={i} sx={{ py: 1.5, bgcolor: n.color, '&:hover': { filter: 'brightness(0.97)' } }}>
            <Box>
              <Typography variant="body2" fontWeight={600} sx={{ fontFamily: 'Poppins' }}>{n.title}</Typography>
              <Typography variant="caption" color="text.secondary">{n.msg}</Typography>
              <Typography variant="caption" display="block" color="text.disabled">{n.time}</Typography>
            </Box>
          </MenuItem>
        ))}
      </Menu>
    </AppBar>
  );
}
