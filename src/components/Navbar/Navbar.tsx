import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Container,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  Typography,
} from '@mui/material';
import {
  Sun,
  Moon,
  Menu as MenuIcon,
  X,
  Code2,
  User,
  FolderGit2,
  Briefcase,
  Wrench,
  Mail,
  FileDown,
} from 'lucide-react';
import { useThemeMode } from '../../theme/ThemeContext';
import { developerBio } from '../../data/portfolioData';
import './Navbar.css';

export const Navbar: React.FC = () => {
  const { mode, toggleTheme } = useThemeMode();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'Home', path: '/', icon: Code2 },
    { label: 'About', path: '/about', icon: User },
    { label: 'Projects', path: '/projects', icon: FolderGit2 },
    { label: 'Skills', path: '/skills', icon: Wrench },
    { label: 'Experience', path: '/experience', icon: Briefcase },
    { label: 'Contact', path: '/contact', icon: Mail },
  ];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <Box component="nav" className="navbar-root">
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '72px',
          }}
        >
          {/* Logo */}
          <Link to="/" className="nav-brand-logo">
            <div className="brand-icon-box">&lt;/&gt;</div>
            <Typography variant="h6" component="span" sx={{ fontWeight: 800, letterSpacing: '-0.5px' }}>
              Naveen<span className="gradient-text">.dev</span>
            </Typography>
          </Link>

          {/* Desktop Nav Items */}
          <Box className="nav-links-container" sx={{ display: { xs: 'none', md: 'flex' } }}>
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-link-item ${isActive ? 'active' : ''}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </Box>

          {/* Action Buttons */}
          <Box className="nav-action-buttons">
            <button
              className="theme-toggle-btn"
              onClick={toggleTheme}
              aria-label="Toggle dark/light mode"
              title={`Switch to ${mode === 'dark' ? 'Light' : 'Dark'} mode`}
            >
              {mode === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <Button
              variant="contained"
              color="primary"
              startIcon={<FileDown size={18} />}
              sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
              href={developerBio.resumeUrl}
              target="_blank"
            >
              Resume
            </Button>

            {/* Mobile menu icon */}
            <IconButton
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ display: { md: 'none' }, color: 'inherit' }}
            >
              <MenuIcon size={24} />
            </IconButton>
          </Box>
        </Box>
      </Container>

      {/* Mobile Navigation Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        slotProps={{
          paper: {
            sx: {
              width: 280,
              background: mode === 'dark' ? '#0f172a' : '#ffffff',
              padding: '24px 16px',
            },
          },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 800 }}>
            Navigation
          </Typography>
          <IconButton onClick={handleDrawerToggle} sx={{ color: 'inherit' }}>
            <X size={22} />
          </IconButton>
        </Box>

        <List sx={{ width: '100%' }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <ListItem key={item.path} disablePadding sx={{ mb: 1 }}>
                <Link
                  to={item.path}
                  className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                  onClick={handleDrawerToggle}
                  style={{ width: '100%' }}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </Link>
              </ListItem>
            );
          })}
        </List>

        <Box sx={{ mt: 3, pt: 3, borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
          <Button
            variant="contained"
            color="primary"
            fullWidth
            startIcon={<FileDown size={18} />}
            href={developerBio.resumeUrl}
            target="_blank"
          >
            Download Resume
          </Button>
        </Box>
      </Drawer>
    </Box>
  );
};
