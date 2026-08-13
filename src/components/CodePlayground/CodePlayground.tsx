import React, { useState } from 'react';
import { Card, Box, Typography, Grid, Slider, Button, Chip } from '@mui/material';
import { Sparkles, Terminal, Copy, Check } from 'lucide-react';
import './CodePlayground.css';

export const CodePlayground: React.FC = () => {
  const [accentColor, setAccentColor] = useState('#6366f1');
  const [borderRadius, setBorderRadius] = useState(16);
  const [blurAmount, setBlurAmount] = useState(12);
  const [copied, setCopied] = useState(false);

  const colors = ['#6366f1', '#06b6d4', '#10b981', '#f59e0b', '#ec4899'];

  const generatedCss = `
.custom-card {
  background: rgba(17, 24, 39, 0.7);
  backdrop-filter: blur(${blurAmount}px);
  border-radius: ${borderRadius}px;
  border: 1px solid ${accentColor}40;
  box-shadow: 0 10px 30px ${accentColor}20;
}`;

  const copyCode = () => {
    navigator.clipboard.writeText(generatedCss.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="playground-card">
      <div className="playground-header">
        <div className="window-dots">
          <div className="dot dot-red" />
          <div className="dot dot-yellow" />
          <div className="dot dot-green" />
        </div>
        <Typography variant="caption" className="font-mono" sx={{ color: '#9ca3af', display: 'flex', alignItems: 'center', gap: 1 }}>
          <Terminal size={14} /> Interactive UI Design Token Generator
        </Typography>
        <div style={{ width: 40 }} />
      </div>

      <Box className="playground-body">
        <Grid container spacing={4} sx={{ alignItems: 'center' }}>
          {/* Controls */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
              <Sparkles size={18} color="#6366f1" /> Live Component Controls
            </Typography>

            <Box sx={{ mb: 2.5 }}>
              <Typography variant="body2" sx={{ mb: 1, fontWeight: 600 }}>
                Accent Color
              </Typography>
              <Box sx={{ display: 'flex', gap: 1.5 }}>
                {colors.map((c) => (
                  <div
                    key={c}
                    onClick={() => setAccentColor(c)}
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      backgroundColor: c,
                      cursor: 'pointer',
                      border: accentColor === c ? '3px solid #ffffff' : '2px solid transparent',
                      boxShadow: accentColor === c ? `0 0 12px ${c}` : 'none',
                      transition: 'all 0.2s ease',
                    }}
                  />
                ))}
              </Box>
            </Box>

            <Box sx={{ mb: 2.5 }}>
              <Typography variant="body2" sx={{ mb: 1, fontWeight: 600 }}>
                Border Radius ({borderRadius}px)
              </Typography>
              <Slider
                value={borderRadius}
                min={0}
                max={32}
                onChange={(_, val) => setBorderRadius(val as number)}
                sx={{ color: accentColor }}
              />
            </Box>

            <Box sx={{ mb: 2.5 }}>
              <Typography variant="body2" sx={{ mb: 1, fontWeight: 600 }}>
                Glass Backdrop Blur ({blurAmount}px)
              </Typography>
              <Slider
                value={blurAmount}
                min={0}
                max={24}
                onChange={(_, val) => setBlurAmount(val as number)}
                sx={{ color: accentColor }}
              />
            </Box>
          </Grid>

          {/* Live Preview & Code */}
          <Grid size={{ xs: 12, md: 6 }}>
            <div
              className="preview-preview-box"
              style={{
                background: 'rgba(17, 24, 39, 0.65)',
                backdropFilter: `blur(${blurAmount}px)`,
                borderRadius: `${borderRadius}px`,
                border: `1px solid ${accentColor}40`,
                boxShadow: `0 10px 30px ${accentColor}25`,
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                Interactive UI Component
              </Typography>
              <Chip label="React 19 + CSS Modules" sx={{ background: `${accentColor}20`, color: accentColor, fontWeight: 700 }} />
              <Button
                variant="contained"
                sx={{
                  background: accentColor,
                  borderRadius: `${Math.max(4, borderRadius - 8)}px`,
                  '&:hover': { background: accentColor, filter: 'brightness(1.1)' },
                }}
              >
                Sample Action Button
              </Button>
            </div>

            <Box
              sx={{
                mt: 2,
                p: 2,
                borderRadius: '12px',
                background: '#090d16',
                border: '1px solid rgba(255,255,255,0.08)',
                position: 'relative',
              }}
            >
              <Typography variant="caption" className="font-mono" sx={{ display: 'block', color: '#818cf8', whiteSpace: 'pre-wrap' }}>
                {generatedCss.trim()}
              </Typography>
              <Button
                size="small"
                onClick={copyCode}
                startIcon={copied ? <Check size={14} /> : <Copy size={14} />}
                sx={{
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  color: copied ? '#10b981' : '#9ca3af',
                  fontSize: '0.75rem',
                }}
              >
                {copied ? 'Copied!' : 'Copy CSS'}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Card>
  );
};
