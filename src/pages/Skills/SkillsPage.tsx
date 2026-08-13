import React from 'react';
import { Container, Grid, Box } from '@mui/material';
import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import { SkillBadge } from '../../components/SkillBadge/SkillBadge';
import { skillsData } from '../../data/portfolioData';
import './SkillsPage.css';

export const SkillsPage: React.FC = () => {
  return (
    <Box className="skills-page-wrapper">
      <Container maxWidth="lg">
        <SectionHeader
          badge="Technical Skills Matrix"
          title="Tools & Technologies Competency"
          subtitle="A comprehensive overview of frameworks, styling paradigms, build systems, and development methodologies."
        />
        <Grid container spacing={3} sx={{ mt: 2, }}>
          {skillsData.map((skill) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={skill.id}>
              <SkillBadge skill={skill} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};
