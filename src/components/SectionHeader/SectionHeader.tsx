import React from 'react';
import { Box, Typography } from '@mui/material';
import './SectionHeader.css';

interface SectionHeaderProps {
  badge: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  title,
  subtitle,
  center = true,
}) => {
  return (
    <Box className={`section-header-wrapper ${center ? 'text-center' : ''}`}>
      <div className="section-badge-chip">
        <span className="badge-dot"></span>
        {badge}
      </div>
      <Typography variant="h3" className="section-title">
        {title}
      </Typography>
      {subtitle && (
        <Typography variant="body1" className="section-subtitle">
          {subtitle}
        </Typography>
      )}
    </Box>
  );
};
