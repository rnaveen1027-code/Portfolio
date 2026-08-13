import React, { useState } from 'react';
import { Container, Grid, Box, Typography, Card, TextField, Button, Snackbar, Alert, CircularProgress } from '@mui/material';
import { Mail, MapPin, Send, CheckCircle2, Copy, Clock } from 'lucide-react';
import confetti from 'canvas-confetti';
import { GithubIcon, LinkedinIcon } from '../../components/SocialIcons';
import { SectionHeader } from '../../components/SectionHeader/SectionHeader';
import { developerBio } from '../../data/portfolioData';
import './ContactPage.css';
// Replace 'YOUR_ACCESS_KEY_HERE' with your actual Web3Forms access key from https://web3forms.com
const WEB3FORMS_ACCESS_KEY = 'YOUR_ACCESS_KEY_HERE';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [copiedEmail, setCopiedEmail]     = useState(false);
  const [snackbarOpen, setSnackbarOpen]   = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState<'success' | 'error'>('success');
  const [loading, setLoading]             = useState(false);
  const [toastMessage, setToastMessage]   = useState('');
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(developerBio.email)}`;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(developerBio.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setSnackbarSeverity('error');
      setToastMessage('Please fill in all required fields.');
      setSnackbarOpen(true);
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key:    WEB3FORMS_ACCESS_KEY,
          name:          formData.name,
          email:         formData.email,
          subject:       `Portfolio Contact: ${formData.subject || 'New Message'}`,
          message:       formData.message,
          from_name:     'Portfolio Contact Form',
          botcheck:      false,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSnackbarSeverity('success');
        setToastMessage(`✅ Message sent! Check ${developerBio.email} — it'll arrive shortly.`);
        setSnackbarOpen(true);
        setFormData({ name: '', email: '', subject: '', message: '' });

        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b'],
        });
      } else {
        throw new Error(result.message || 'Submission failed');
      }
    } catch (error) {
      console.error('Web3Forms error:', error);
      setSnackbarSeverity('error');
      setToastMessage('❌ Send failed. Please email directly at ' + developerBio.email);
      setSnackbarOpen(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box className="contact-page-wrapper">
      <Container maxWidth="lg">
        <SectionHeader
          badge="Get In Touch"
          title="Let's Build Something Amazing Together"
          subtitle="Have a project in mind, a question about my work, or an open engineering role? Send a message!"
        />

        <Grid container spacing={5}>
          {/* ── Contact Details ── */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Card className="contact-card-box glass-panel">
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>
                Direct Contact Details
              </Typography>

              {/* Email row */}
              <div className="contact-info-item">
                <div className="contact-icon-circle">
                  <Mail size={22} />
                </div>
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                    Email Address
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {developerBio.email}
                  </Typography>
                </Box>
                <Button
                  size="small"
                  onClick={copyToClipboard}
                  sx={{ minWidth: 'auto' }}
                  title={copiedEmail ? 'Copied!' : 'Copy Email'}
                >
                  {copiedEmail ? <CheckCircle2 size={18} color="#10b981" /> : <Copy size={18} />}
                </Button>
              </div>

              {/* Location row */}
              <div className="contact-info-item">
                <div className="contact-icon-circle" style={{ background: '#06b6d4' }}>
                  <MapPin size={22} />
                </div>
                <Box>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                    Current Location
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {developerBio.location}
                  </Typography>
                </Box>
              </div>

              {/* Response time row */}
              <div className="contact-info-item">
                <div className="contact-icon-circle" style={{ background: '#f59e0b' }}>
                  <Clock size={22} />
                </div>
                <Box>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                    Response Time
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    Within 24 hours
                  </Typography>
                </Box>
              </div>

              {/* Social links */}
              <Box sx={{ mt: 4 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                  Connect on Socials
                </Typography>
                <Box sx={{ display: 'flex', gap: 1.5 }}>
                  <a href={developerBio.github}   target="_blank" rel="noreferrer" className="footer-social-link" aria-label="GitHub">
                    <GithubIcon size={20} />
                  </a>
                  <a href={developerBio.linkedin} target="_blank" rel="noreferrer" className="footer-social-link" aria-label="LinkedIn">
                    <LinkedinIcon size={20} />
                  </a>
                  <a href={gmailComposeUrl}       target="_blank" rel="noreferrer" className="footer-social-link" aria-label="Email">
                    <Mail size={20} />
                  </a>
                </Box>
              </Box>
            </Card>
          </Grid>

          {/* ── Contact Form ── */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Card className="contact-card-box glass-panel">
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>
                Send a Message
              </Typography>

              <form onSubmit={handleSubmit} noValidate>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      required
                      fullWidth
                      label="Your Name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      variant="outlined"
                      autoComplete="name"
                    />
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      required
                      fullWidth
                      type="email"
                      label="Your Email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      variant="outlined"
                      autoComplete="email"
                    />
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      label="Subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      variant="outlined"
                      placeholder="e.g. Job Opportunity / Project Collaboration"
                    />
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    <TextField
                      required
                      fullWidth
                      multiline
                      rows={5}
                      label="Your Message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      variant="outlined"
                      placeholder="Tell me about your project, opportunity, or question..."
                    />
                  </Grid>

                  <Grid size={{ xs: 12 }} sx={{ mt: 1 }}>
                    <Button
                      type="submit"
                      variant="contained"
                      color="primary"
                      size="large"
                      disabled={loading}
                      endIcon={loading ? <CircularProgress size={18} color="inherit" /> : <Send size={18} />}
                      fullWidth
                      sx={{ py: 1.5, fontWeight: 700, fontSize: '1rem' }}
                    >
                      {loading ? 'Sending...' : 'Send Message'}
                    </Button>
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', textAlign: 'center' }}>
                      🔒 Your info is safe. I'll respond within 24 hours.
                    </Typography>
                  </Grid>
                </Grid>
              </form>
            </Card>
          </Grid>
        </Grid>

        <Snackbar
          open={snackbarOpen}
          autoHideDuration={7000}
          onClose={() => setSnackbarOpen(false)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert
            onClose={() => setSnackbarOpen(false)}
            severity={snackbarSeverity}
            sx={{ width: '100%', borderRadius: '12px', fontWeight: 600 }}
          >
            {toastMessage}
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
};
