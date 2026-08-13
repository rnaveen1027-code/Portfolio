import React from 'react';
import { Link } from 'react-router-dom';
import { Container, Grid, Box, Typography, Button, Card } from '@mui/material';
import { ArrowRight, FolderGit2, Mail } from 'lucide-react';
import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import { ProjectCard } from '../../components/ProjectCard/ProjectCard';
import { SkillBadge } from '../../components/SkillBadge/SkillBadge';
import { CodePlayground } from '../../components/CodePlayground/CodePlayground';
import { developerBio, statsData, projectsData, skillsData, } from '../../data/portfolioData';
import './HomePage.css';

export const HomePage: React.FC = () => {
  const featuredProjects = projectsData.filter((p) => p.featured);
  const featuredSkills = skillsData.filter((s) => s.popular).slice(0, 6);

  return (
    <Box className="home-page-wrapper">
      {/* Hero Section */}
      <section className="hero-section">
        <Container maxWidth="lg">
          <Grid container spacing={6} sx={{ alignItems: 'center' }}>
            <Grid size={{ xs: 12, md: 7 }}>
              <div className="hero-available-badge">
                <div className="ping-dot-container">
                  <div className="ping-dot" />
                  <div className="ping-core" />
                </div>
                <span>Available for new projects & roles</span>
              </div>

              <Typography variant="h4" className="hero-headline">
                Building  <span className="gradient-text">Modern Frontend</span> Experiences with React & TypeScript.
              </Typography>

              <Typography variant="body1" className="hero-subtext">
                Hi, I'm <strong>{developerBio.name}</strong>. {developerBio.subtitle}
              </Typography>

              <div className="hero-cta-group">
                <Button
                  component={Link}
                  to="/projects"
                  variant="contained"
                  color="primary"
                  size="large"
                  endIcon={<ArrowRight size={18} />}
                >
                  Explore My Work
                </Button>

                <Button
                  component={Link}
                  to="/contact"
                  variant="outlined"
                  size="large"
                  startIcon={<Mail size={18} />}
                >
                  Get In Touch
                </Button>
              </div>
            </Grid>

            {/* Interactive Code Preview Widget */}
            <Grid size={{ xs: 12, md: 5 }}>
              <Card className="hero-code-card animate-float">
                <div className="hero-code-header">
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <div className="dot dot-red" />
                    <div className="dot dot-yellow" />
                    <div className="dot dot-green" />
                  </Box>
                  <Typography variant="caption" className="font-mono" sx={{ color: '#818cf8' }}>
                    DeveloperProfile.tsx
                  </Typography>
                </div>
                <Box sx={{ p: 3 }}>
                  <Typography variant="body2" className="font-mono" sx={{ color: '#9ca3af', lineHeight: 1.8 }}>
                    <span style={{ color: '#c084fc' }}>const</span> <span style={{ color: '#38bdf8' }}>developer</span> = &#123;<br />
                    &nbsp;&nbsp;name: <span style={{ color: '#a7f3d0' }}>"{developerBio.name}"</span>,<br />
                    &nbsp;&nbsp;role: <span style={{ color: '#a7f3d0' }}>"{developerBio.role}"</span>,<br />
                    &nbsp;&nbsp;coreStack: [<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#a7f3d0' }}>"React 19"</span>, <span style={{ color: '#a7f3d0' }}>"TypeScript"</span>,<br />
                    &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#a7f3d0' }}>"Redux Toolkit"</span>, <span style={{ color: '#a7f3d0' }}>"MUI, bootstrap"</span><br />
                    &nbsp;&nbsp;],<br />
                    &nbsp;&nbsp;performanceScore: <span style={{ color: '#fde047' }}>98.7</span>,<br />
                    &nbsp;&nbsp;passionateAbout: <span style={{ color: '#a7f3d0' }}>"Scalable High-Performance UI"</span><br />
                    &#125;;
                  </Typography>
                </Box>
              </Card>
            </Grid>
          </Grid>

          {/* Stats Grid */}
          <Grid container spacing={3} sx={{ mt: 6 }}>
            {statsData.map((stat, idx) => (
              <Grid size={{ xs: 6, md: 3 }} key={idx}>
                <Card className="stats-card-box glass-panel">
                  <Typography variant="h3" sx={{ fontWeight: 800, mb: 0.5 }} className="gradient-text">
                    {stat.value}
                  </Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    {stat.label}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    {stat.description}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </section>

      {/* Featured Projects Section */}
      <section style={{ padding: '44px 0' }}>
        <Container maxWidth="lg">
          <SectionHeader
            badge="Portfolio Showcase"
            title="Featured GitHub Projects"
            subtitle="Explore my GitHub projects, featuring real-world frontend applications, reusable UI components, API integrations, and modern web technologies built with React, TypeScript, MUI, and Node.js."
          />

          <Grid container spacing={3}>
            {featuredProjects.map((project) => (
              <Grid size={{ xs: 12, md: 4 }} key={project.id}>
                <ProjectCard project={project} />
              </Grid>
            ))}
          </Grid>

          <Box sx={{ textAlign: 'center', mt: 3 }}>
            <Button
              component={Link}
              to="/projects"
              variant="outlined"
              size="medium"
              endIcon={<FolderGit2 size={18} />}
            >
              View All Projects ({projectsData.length})
            </Button>
          </Box>
        </Container>
      </section>

      {/* Tech Stack Overview */}
      <section style={{ padding: '44px 0', background: 'rgba(99, 102, 241, 0.03)' }}>
        <Container maxWidth="lg">
          <SectionHeader
            badge="Technical Mastery"
            title="Core Technology Stack"
            subtitle="Specialized in building scalable, accessible, and high-performance user interfaces."
          />

          <Grid container spacing={2.5}>
            {featuredSkills.map((skill) => (
              <Grid size={{ xs: 12, sm: 6, md: 4}} key={skill.id}>
                <SkillBadge skill={skill} />
              </Grid>
            ))}
          </Grid>

          <Box sx={{ textAlign: 'center', mt: 3 }}>
            <Button component={Link} to="/skills" variant="outlined" endIcon={<ArrowRight size={18} />}>
              Explore Full Tech Matrix
            </Button>
          </Box>
        </Container>
      </section>

      {/* Interactive Frontend Playground Section */}
      <section style={{ padding: '20px 0' }}>
        <Container maxWidth="lg">
          <SectionHeader
            badge="Live Interactive Playground"
            title="Design System Token Tester"
            subtitle="Try out live UI component modifications directly inside the portfolio."
          />

          <CodePlayground />
        </Container>
      </section>
    </Box>
  );
};
