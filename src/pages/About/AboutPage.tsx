import React from 'react';
import { Container, Grid, Box, Typography, Button, Card } from '@mui/material';
import { MapPin, Mail, FileDown, CheckCircle } from 'lucide-react';
import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import { developerBio, statsData } from '../../data/portfolioData';
import './AboutPage.css';

export const AboutPage: React.FC = () => {
const principles = [
  {
    title: "Clean & Maintainable Code",
    desc: "Writing clean, readable code with a structured approach and reusable React components for easier maintenance."
  },
  {
    title: "Responsive UI",
    desc: "Building responsive and user-friendly interfaces that work smoothly across desktop, tablet, and mobile devices."
  },
  {
    title: "Reusable Components",
    desc: "Creating modular and reusable React components using TypeScript and Material UI to keep interfaces consistent."
  },
  {
    title: "Continuous Learning",
    desc: "Continuously improving my frontend skills by learning modern technologies, exploring best practices, and building practical projects."
  }
];

  return (
    <Box className="about-page-wrapper">
      <Container maxWidth="lg" className="about-hero-section">
        <SectionHeader
          badge="About Me"
          title="Frontend Engineer | UI Developer"
          subtitle="Passionate about learning modern frontend technologies and building clean, responsive web applications."
        />

        <Grid container spacing={5} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 7 }}>
            <Card className="about-profile-card glass-panel">
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>
                My Journey into Frontend Development 
              </Typography>

              {developerBio.bioText.map((paragraph, i) => (
                <p key={i} className="about-bio-paragraph">
                  {paragraph}
                </p>
              ))}

              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, my: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <MapPin size={18} color="#6366f1" />
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {developerBio.location}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Mail size={18} color="#6366f1" />
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {developerBio.email}
                  </Typography>
                </Box>
              </Box>

              <Button
                variant="contained"
                color="primary"
                startIcon={<FileDown size={18} />}
                href={developerBio.resumeUrl}
                target="_blank"
              >
                Download Resume (PDF)
              </Button>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <Grid container spacing={2}>
              {statsData.map((stat, idx) => (
                <Grid size={{ xs: 6 }} key={idx}>
                  <Card className="glass-panel" sx={{ p: 2.7, textAlign: 'center' }}>
                    <Typography variant="h3" className="gradient-text" sx={{ fontWeight: 800, mb: 1 }}>
                      {stat.value}
                    </Typography>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      {stat.label}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {stat.description}
                    </Typography>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>

        {/* Engineering Philosophy */}
        <Box sx={{ mt: 8 }}>
          <SectionHeader
            badge="My Development Approach"
            title="Core Development Principles"
            subtitle="The fundamental standards that drive every line of code I write."
          />

          <Grid container spacing={3}>
            {principles.map((item, index) => (
              <Grid size={{ xs: 12, sm: 6 }} key={index}>
                <Card className="glass-panel" sx={{ p: 3, height: '100%' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                    <CheckCircle size={22} color="#6366f1" />
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      {item.title}
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
                    {item.desc}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};
