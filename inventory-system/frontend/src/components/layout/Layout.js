import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  useTheme,
  useMediaQuery,
  Divider,
} from '@mui/material';

import DashboardIcon from '@mui/icons-material/Dashboard';
import InventoryIcon from '@mui/icons-material/Inventory2';
import PeopleIcon from '@mui/icons-material/People';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import MenuIcon from '@mui/icons-material/Menu';

const DRAWER_WIDTH = 240;

const NAV_ITEMS = [
  { label: 'Dashboard', icon: <DashboardIcon />, path: '/' },
  { label: 'Products', icon: <InventoryIcon />, path: '/products' },
  { label: 'Customers', icon: <PeopleIcon />, path: '/customers' },
  { label: 'Orders', icon: <ShoppingCartIcon />, path: '/orders' },
];

export default function Layout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const drawerContent = (
    <Box>
      <Toolbar
        sx={{
          background:
            'linear-gradient(135deg, #00b2cc 0%, #00e5ff 100%)',
        }}
      >
        <InventoryIcon sx={{ color: '#020c18', mr: 1 }} />
        <Typography
          variant="h6"
          sx={{
            color: '#020c18',
            fontWeight: 700,
            letterSpacing: 0.5,
          }}
        >
          InvenTrack
        </Typography>
      </Toolbar>

      <Divider />

      <List sx={{ pt: 1 }}>
        {NAV_ITEMS.map(({ label, icon, path }) => {
          const active = location.pathname === path;

          return (
            <ListItem key={path} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => {
                  navigate(path);
                  if (isMobile) setMobileOpen(false);
                }}
                selected={active}
                sx={{
                  mx: 1,
                  borderRadius: 2,

                  '&.Mui-selected': {
                    background:
                      'linear-gradient(135deg, rgba(0,229,255,0.18), rgba(0,229,255,0.05))',
                    borderLeft: '3px solid #00e5ff',
                    color: '#00e5ff',

                    '& .MuiListItemIcon-root': {
                      color: '#00e5ff',
                    },
                  },

                  '&:hover': {
                    background: 'rgba(0,229,255,0.08)',
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>
                  {icon}
                </ListItemIcon>

                <ListItemText
                  primary={label}
                  primaryTypographyProps={{
                    fontWeight: active ? 600 : 400,
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );

  return (
    <Box
      sx={{
        display: 'flex',
        background: '#020c18',
        minHeight: '100vh',
      }}
    >
      {isMobile && (
        <AppBar
          position="fixed"
          sx={{
            zIndex: theme.zIndex.drawer + 1,
          }}
        >
          <Toolbar>
            <IconButton
              color="inherit"
              onClick={() => setMobileOpen(true)}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>

            <Typography variant="h6" fontWeight={700}>
              InvenTrack
            </Typography>
          </Toolbar>
        </AppBar>
      )}

      <Drawer
        variant={isMobile ? 'temporary' : 'permanent'}
        open={isMobile ? mobileOpen : true}
        onClose={() => setMobileOpen(false)}
        sx={{
          width: DRAWER_WIDTH,
          flexShrink: 0,

          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            boxSizing: 'border-box',
          },
        }}
      >
        {drawerContent}
      </Drawer>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          mt: isMobile ? 8 : 0,
          minHeight: '100vh',
          background:
            'linear-gradient(135deg, #020c18 0%, #041525 50%, #020c18 100%)',
          color: '#ffffff',
        }}
      >
        {children}
      </Box>
    </Box>
  );
}