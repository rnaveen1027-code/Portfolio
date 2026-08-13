import React, { useState, useMemo } from 'react';
import { Container, Grid, Box, TextField, InputAdornment } from '@mui/material';
import { Search } from 'lucide-react';
import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import { ProjectCard } from '../../components/ProjectCard/ProjectCard';
import { projectsData } from '../../data/portfolioData';
import './ProjectsPage.css';

export const ProjectsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All','Full-Stack Development', 'React', 'Frontend Web Application', 'Frontend Development'];

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <Box className="projects-page-wrapper">
      <Container maxWidth="lg">
        <SectionHeader
          badge="Featured Works"
          title="Project Showcase & Case Studies"
          subtitle="Explore my frontend projects, technical implementations, and source code on GitHub."
        />

        {/* Search & Filter bar */}
        <Box sx={{ mb: 4, maxWidth: 500, mx: 'auto' }}>
          <TextField
            fullWidth
            placeholder="Search projects by title or tech tag..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Search size={20} color="#9ca3af" />
                  </InputAdornment>
                ),
                sx: { borderRadius: '14px' },
              },
            }}
          />
        </Box>

        <div className="projects-filter-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-chip-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <Grid container spacing={4}>
          {filteredProjects.map((project) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={project.id}>
              <ProjectCard project={project} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};
