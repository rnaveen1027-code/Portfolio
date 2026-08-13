import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Grid, Box, Typography, Divider } from '@mui/material';
import { Mail, ArrowUp, Heart } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../SocialIcons';
import { developerBio } from '../../data/portfolioData';
import './Footer.css';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(developerBio.email)}`;

  return (
    <Box component="footer" className="footer-root">
      <Container maxWidth="lg">
        <Grid container spacing={4} sx={{ justifyContent: 'space-between' }}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Typography variant="h5" sx={{ fontWeight: 800, mb: 1.5 }}>
              Naveen<span className="gradient-text">.dev</span>
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 360, mb: 3 }}>
              {developerBio.subtitle}
            </Typography>
            <Box sx={{ display: 'flex', gap: 1.5 }}>
              <a
                href={developerBio.github}
                target="_blank"
                rel="noreferrer"
                className="footer-social-link"
                aria-label="GitHub"
              >
                <GithubIcon size={20} />
              </a>
              <a
                href={developerBio.linkedin}
                target="_blank"
                rel="noreferrer"
                className="footer-social-link"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={20} />
              </a>
              <a
                href={gmailComposeUrl}
                target="_blank"
                rel="noreferrer"
                className="footer-social-link"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </Box>
          </Grid>

          <Grid size={{ xs: 6, sm: 3, md: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
              Navigation
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Link to="/" style={{ color: 'inherit', textDecoration: 'none', opacity: 0.8 }}>
                Home
              </Link>
              <Link to="/about" style={{ color: 'inherit', textDecoration: 'none', opacity: 0.8 }}>
                About
              </Link>
              <Link to="/projects" style={{ color: 'inherit', textDecoration: 'none', opacity: 0.8 }}>
                Projects
              </Link>
              <Link to="/skills" style={{ color: 'inherit', textDecoration: 'none', opacity: 0.8 }}>
                Skills
              </Link>
            </Box>
          </Grid>

          <Grid size={{ xs: 6, sm: 3, md: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
              Explore
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Link to="/experience" style={{ color: 'inherit', textDecoration: 'none', opacity: 0.8 }}>
                Experience
              </Link>
              <Link to="/contact" style={{ color: 'inherit', textDecoration: 'none', opacity: 0.8 }}>
                Contact
              </Link>
              <a
                href={developerBio.resumeUrl}
                target="_blank"
                rel="noreferrer"
                style={{ color: 'inherit', textDecoration: 'none', opacity: 0.8 }}
              >
                Resume PDF
              </a>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: 'flex', flexDirection: 'column', alignItems: { xs: 'flex-start', md: 'flex-end' } }}>
            <button className="scroll-top-btn" onClick={scrollToTop} title="Back to top" aria-label="Back to top">
              <ArrowUp size={20} />
            </button>
            <Typography variant="caption" sx={{ color: 'text.secondary', mt: 2, textAlign: { md: 'right' } }}>
              Available for freelance projects & full-time frontend opportunities.
            </Typography>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, borderColor: 'divider' }} />

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            © {new Date().getFullYear()} Naveen Raj. Built with React 19, TypeScript & MUI.
          </Typography>

          <Typography variant="body2" sx={{ color: 'text.secondary', display: 'flex', alignItems: 'center', gap: 0.5 }}>
            Crafted with <Heart size={16} color="#ef4444" fill="#ef4444" /> for modern web experiences
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};
