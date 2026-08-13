import React from 'react';
import { Card, Box, Typography } from '@mui/material';
import {
  Code2,
  FileCode2,
  Globe,
  Layout,
  Palette,
  Layers,
  RefreshCw,
  Sparkles,
  Cpu,
  Box as BoxIcon,
  CheckCircle2,
  Server,
  Database,
  FileText,
  Package,
  Cloud,
  GitBranch,
} from 'lucide-react';
import type { Skill } from '../../types/portfolio';
import './SkillBadge.css';

interface SkillBadgeProps {
  skill: Skill;
}

const iconMap: Record<string, React.ElementType> = {
  Code2,
  FileCode2,
  Globe,
  Layout,
  Palette,
  Layers,
  RefreshCw,
  Sparkles,
  Cpu,
  Box: BoxIcon,
  CheckCircle2,
  Server,
  Database,
  FileText,
  Container: Package, // lucide-react exports Package for container/box icon
  Cloud,
  GitBranch,
};

export const SkillBadge: React.FC<SkillBadgeProps> = ({ skill }) => {
  const IconComponent = iconMap[skill.iconName] || Code2;

  return (
    <Card className="skill-badge-card">
      <div className="skill-badge-header">
        <div className="skill-icon-box">
          <IconComponent size={22} />
        </div>
        <span className="skill-percent-label">{skill.level}%</span>
      </div>

      <Box>
        <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.05rem', mb: 0.5 }}>
          {skill.name}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.85rem', lineHeight: 1.4 }}>
          {skill.description}
        </Typography>
      </Box>

      <div className="skill-progress-bar-track">
        <div className="skill-progress-bar-fill" style={{ width: `${skill.level}%` }} />
      </div>
    </Card>
  );
};
