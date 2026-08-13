import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Box } from '@mui/material';
import { CustomThemeProvider } from './theme/ThemeContext';
import { CanvasBg } from './components/InteractiveBackground/CanvasBg';
import { Navbar } from './components/Navbar/Navbar';
import { Footer } from './components/Footer/Footer';
import { HomePage } from './pages/Home/HomePage';
import { AboutPage } from './pages/About/AboutPage';
import { ProjectsPage } from './pages/Projects/ProjectsPage';
import { SkillsPage } from './pages/Skills/SkillsPage';
import { ExperiencePage } from './pages/Experience/ExperiencePage';
import { ContactPage } from './pages/Contact/ContactPage';
import './App.css';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <CustomThemeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
          <CanvasBg />
          <Navbar />
          <Box component="main" sx={{ flexGrow: 1, zIndex: 1, position: 'relative' }}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/skills" element={<SkillsPage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </Box>
          <Footer />
        </Box>
      </BrowserRouter>
    </CustomThemeProvider>
  );
}

export default App;