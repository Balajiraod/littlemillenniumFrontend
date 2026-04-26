import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText,
  Box, Typography, Avatar, Divider, Chip, IconButton, Tooltip,
} from '@mui/material';
import {
  Dashboard, School, EventNote, Payment, Assessment,
  DirectionsBus, PhotoLibrary, Business, Settings, ChildCare,
  ChevronLeft, ChevronRight, LocalActivity, FamilyRestroom,
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import logo from '@assets/images/logo.png';
import smallLogo from '@assets/images/smalllogo.png';

const DRAWER_WIDTH = 260;
const COLLAPSED_WIDTH = 72;

const NAV_ITEMS = [
  { label: 'Dashboard',    icon: Dashboard,      path: '/dashboard',    roles: ['super-admin', 'branch-admin', 'teacher', 'parent', 'accountant'] },
  { label: 'Children',     icon: ChildCare,       path: '/children',     roles: ['super-admin', 'branch-admin', 'teacher'] },
  { label: 'Attendance',   icon: EventNote,       path: '/attendance',   roles: ['super-admin', 'branch-admin', 'teacher'] },
  { label: 'Teachers',     icon: School,          path: '/teachers',     roles: ['super-admin', 'branch-admin'] },
  { label: 'Activities',   icon: LocalActivity,   path: '/activities',   roles: ['super-admin', 'branch-admin', 'teacher'] },
  { label: 'Reports',      icon: Assessment,      path: '/reports',      roles: ['super-admin', 'branch-admin', 'teacher', 'parent'] },
  { label: 'Fees',         icon: Payment,         path: '/fees',         roles: ['super-admin', 'branch-admin', 'accountant', 'parent'] },
  { label: 'Parent Portal',icon: FamilyRestroom,  path: '/parent-portal',roles: ['parent'] },
  { label: 'Transport',    icon: DirectionsBus,   path: '/transport',    roles: ['super-admin', 'branch-admin'] },
  { label: 'Gallery',      icon: PhotoLibrary,    path: '/gallery',      roles: ['super-admin', 'branch-admin', 'teacher', 'parent'] },
  { label: 'Branches',     icon: Business,        path: '/branches',     roles: ['super-admin'] },
  { label: 'Settings',     icon: Settings,        path: '/settings',     roles: ['super-admin', 'branch-admin'] },
];

const ROLE_LABELS = {
  'super-admin': 'Super Admin',
  'branch-admin': 'Branch Admin',
  teacher: 'Teacher',
  parent: 'Parent',
  accountant: 'Accountant',
  driver: 'Driver',
};

const ROLE_COLORS = {
  'super-admin': 'error',
  'branch-admin': 'warning',
  teacher: 'success',
  parent: 'info',
  accountant: 'secondary',
};

export default function Sidebar({ mobileOpen, onMobileClose }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  const visibleItems = NAV_ITEMS.filter(item => item.roles.includes(user?.role));
  const drawerWidth = collapsed ? COLLAPSED_WIDTH : DRAWER_WIDTH;

  const DrawerContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: 'white', overflow: 'hidden' }}>

      {/* ── Brand header ── */}
      <Box sx={{
        px: collapsed ? 1 : 2,
        py: 1.5,
        background: 'linear-gradient(135deg, #FFB300 0%, #FF8F00 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: collapsed ? 'center' : 'flex-start',
        minHeight: 72,
        gap: 1.5,
      }}>
        <Box sx={{
          bgcolor: 'white',
          borderRadius: collapsed ? '50%' : 2,
          px: collapsed ? 0 : 1.5,
          py: 0.75,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          width: collapsed ? 44 : 'auto',
          height: collapsed ? 44 : 'auto',
        }}>
          {collapsed ? (
            <Box
              component="img"
              src={smallLogo}
              alt="LM"
              sx={{ width: 28, height: 28, objectFit: 'contain' }}
            />
          ) : (
            <Box
              component="img"
              src={logo}
              alt="Little Millennium ERP"
              sx={{ height: 36, objectFit: 'contain' }}
            />
          )}
        </Box>
      </Box>

      {/* ── User info (expanded only) ── */}
      {!collapsed && (
        <Box sx={{ px: 2, py: 1.5, bgcolor: '#FAFAFA', borderBottom: '1px solid #f0f0f0' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Avatar sx={{ bgcolor: 'primary.light', width: 40, height: 40, fontSize: '0.875rem', fontFamily: 'Poppins' }}>
              {user?.firstName?.[0]}{user?.lastName?.[0]}
            </Avatar>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography variant="body2" fontWeight={600} noWrap sx={{ fontFamily: 'Poppins' }}>
                {user?.firstName} {user?.lastName}
              </Typography>
              <Chip
                label={ROLE_LABELS[user?.role]}
                size="small"
                color={ROLE_COLORS[user?.role] || 'default'}
                sx={{ height: 18, fontSize: '0.6rem', mt: 0.3 }}
              />
            </Box>
          </Box>
          {user?.branch && (
            <Typography variant="caption" color="text.secondary" sx={{ mt: 0.75, display: 'block', fontFamily: 'Poppins' }}>
              📍 {user.branch.name}
            </Typography>
          )}
        </Box>
      )}

      {/* ── Nav items ── */}
      <List sx={{ flex: 1, overflowY: 'auto', py: 1, px: collapsed ? 0.5 : 1 }}>
        {visibleItems.map((item) => {
          const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
          return (
            <Tooltip key={item.path} title={collapsed ? item.label : ''} placement="right">
              <ListItem disablePadding sx={{ mb: 0.3 }}>
                <ListItemButton
                  onClick={() => { navigate(item.path); if (mobileOpen) onMobileClose(); }}
                  sx={{
                    borderRadius: 2,
                    px: 1.5,
                    py: 0.9,
                    justifyContent: collapsed ? 'center' : 'flex-start',
                    bgcolor: isActive ? 'primary.main' : 'transparent',
                    color: isActive ? 'white' : 'text.primary',
                    '&:hover': { bgcolor: isActive ? 'primary.dark' : 'action.hover' },
                    transition: 'all 0.2s',
                  }}
                >
                  <ListItemIcon sx={{ minWidth: collapsed ? 0 : 36, color: isActive ? 'white' : 'text.secondary' }}>
                    <item.icon fontSize="small" />
                  </ListItemIcon>
                  {!collapsed && (
                    <ListItemText
                      primary={item.label}
                      primaryTypographyProps={{
                        fontSize: '0.85rem',
                        fontWeight: isActive ? 600 : 500,
                        fontFamily: 'Poppins',
                      }}
                    />
                  )}
                </ListItemButton>
              </ListItem>
            </Tooltip>
          );
        })}
      </List>

      {/* ── Collapse toggle ── */}
      <Divider />
      <Box sx={{ p: 1, display: 'flex', justifyContent: collapsed ? 'center' : 'flex-end' }}>
        <IconButton onClick={() => setCollapsed(!collapsed)} size="small">
          {collapsed ? <ChevronRight /> : <ChevronLeft />}
        </IconButton>
      </Box>
    </Box>
  );

  return (
    <>
      {/* Mobile drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box', border: 'none' },
        }}
      >
        {DrawerContent}
      </Drawer>

      {/* Desktop drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          width: drawerWidth,
          flexShrink: 0,
          transition: 'width 0.2s ease',
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            border: 'none',
            boxShadow: '2px 0 20px rgba(0,0,0,0.06)',
            transition: 'width 0.2s ease',
            overflow: 'hidden',
          },
        }}
        open
      >
        {DrawerContent}
      </Drawer>
    </>
  );
}
