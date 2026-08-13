import React from 'react';
import { Container, Box, Typography, Card, Chip } from '@mui/material';
import { Calendar, MapPin, CheckCircle } from 'lucide-react';
import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import { experienceData } from '../../data/portfolioData';
import './ExperiencePage.css';

export const ExperiencePage: React.FC = () => {
  return (
    <Box className="experience-page-wrapper">
      <Container maxWidth="lg">
        <SectionHeader
          badge="Career History"
          title="Professional Work Experience"
          subtitle="A timeline of key software engineering roles, tech achievements, and company contributions."
        />

        <div className="timeline-container">
          {experienceData.map((exp) => (
            <div key={exp.id} className="timeline-item">
              <div className="timeline-dot" />

              <Card className="timeline-card glass-panel">
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1, flexWrap: 'wrap', gap: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>
                    {exp.role}
                  </Typography>
                  <Chip
                    label={exp.type}
                    size="small"
                    sx={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8', fontWeight: 700 }}
                  />
                </Box>

                <Typography variant="subtitle1" sx={{ color: 'primary.main', fontWeight: 700, mb: 1.5 }}>
                  {exp.company}
                </Typography>

                <Box sx={{ display: 'flex', gap: 2, mb: 2.5, color: 'text.secondary', fontSize: '0.85rem' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Calendar size={15} />
                    <span>{exp.period}</span>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <MapPin size={15} />
                    <span>{exp.location}</span>
                  </Box>
                </Box>

                <Box sx={{ mb: 2.5 }}>
                  {exp.description.map((desc, i) => (
                    <Box key={i} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, mb: 1 }}>
                      <CheckCircle size={16} color="#10b981" style={{ marginTop: 3, flexShrink: 0 }} />
                      <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.5 }}>
                        {desc}
                      </Typography>
                    </Box>
                  ))}
                </Box>

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {exp.technologies.map((tech) => (
                    <span key={tech} className="project-tag-chip">
                      {tech}
                    </span>
                  ))}
                </Box>
              </Card>
            </div>
          ))}
        </div>
      </Container>
    </Box>
  );
};
