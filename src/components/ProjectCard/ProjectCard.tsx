import React, { useState } from 'react';
import {
  Card,
  Box,
  Typography,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
} from '@mui/material';
import { ExternalLink, Info, CheckCircle, Sparkles, X } from 'lucide-react';
import { GithubIcon } from '../SocialIcons';
import type { Project } from '../../types/portfolio';
import './ProjectCard.css';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <>
      <Card className="project-card-root">
        <Box className="project-card-media-wrapper">
          <img src={project.image} alt={project.title} className="project-card-image" />
          <div className="project-card-overlay" />
          <span className="project-category-badge">{project.category}</span>
        </Box>

        <Box className="project-card-content">
          <Typography variant="h5" className="project-card-title">
            {project.title}
          </Typography>

          <Typography variant="body2" className="project-card-tagline">
            {project.tagline}
          </Typography>

          <div className="project-tags-container">
            {project.tags.map((tag) => (
              <span key={tag} className="project-tag-chip">
                {tag}
              </span>
            ))}
          </div>

          <div className="project-card-actions">
            <Button
              variant="outlined"
              size="small"
              startIcon={<Info size={16} />}
              onClick={() => setDetailsOpen(true)}
              sx={{ flexGrow: 1 }}
            >
              Details
            </Button>
            <IconButton
              component="a"
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              size="small"
              sx={{ border: '1px solid rgba(255,255,255,0.1)' }}
              title="GitHub Repository"
            >
              <GithubIcon size={18} />
            </IconButton>
            <IconButton
              component="a"
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              size="small"
              color="primary"
              sx={{ border: '1px solid rgba(99,102,241,0.3)' }}
              title="Live Demo"
            >
              <ExternalLink size={18} />
            </IconButton>
          </div>
        </Box>
      </Card>

      {/* Project Details Modal Dialog */}
      <Dialog
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        maxWidth="md"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              borderRadius: '20px',
              backgroundImage: 'none',
              backdropFilter: 'blur(20px)',
            },
          },
        }}
      >
        <DialogTitle sx={{ m: 0, p: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="h5" sx={{ fontWeight: 800 }}>
            {project.title}
          </Typography>
          <IconButton onClick={() => setDetailsOpen(false)}>
            <X size={20} />
          </IconButton>
        </DialogTitle>

        <DialogContent dividers sx={{ p: 3 }}>
          <Box sx={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', mb: 3, height: 300 }}>
            <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </Box>

          <Typography variant="body1" component="p" sx={{ lineHeight: 1.7, fontSize: '1.05rem', mb: 2 }}>
            {project.longDescription || project.description}
          </Typography>

          {project.metrics && (
            <Grid container spacing={2} sx={{ my: 2 }}>
              {project.metrics.map((m, idx) => (
                <Grid size={{ xs: 4 }} key={idx}>
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: '12px',
                      background: 'rgba(99, 102, 241, 0.08)',
                      border: '1px solid rgba(99, 102, 241, 0.2)',
                      textAlign: 'center',
                    }}
                  >
                    <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 800 }}>
                      {m.value}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                      {m.label}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          )}

          {project.highlights && (
            <Box sx={{ mt: 3 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}>
                <Sparkles size={18} color="#6366f1" /> Key Technical Highlights
              </Typography>
              {project.highlights.map((h, i) => (
                <Box key={i} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, mb: 1 }}>
                  <CheckCircle size={18} color="#10b981" style={{ marginTop: 3, flexShrink: 0 }} />
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {h}
                  </Typography>
                </Box>
              ))}
            </Box>
          )}
        </DialogContent>

        <DialogActions sx={{ p: 3, gap: 1.5 }}>
          <Button variant="outlined" component="a" href={project.githubUrl} target="_blank" startIcon={<GithubIcon size={18} />}>
            View Source Code
          </Button>
          {/* <Button variant="contained" color="primary" component="a" href={project.demoUrl} target="_blank" startIcon={<ExternalLink size={18} />}>
            Open Live App
          </Button> */}
        </DialogActions>
      </Dialog>
    </>
  );
};
