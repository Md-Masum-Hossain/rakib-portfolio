import { AnimatePresence, motion } from 'framer-motion';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import MainLayout from '@/components/layout/MainLayout';
import Loader from '@/components/common/Loader';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Skills from '@/pages/Skills';
import Projects from '@/pages/Projects';
import ProjectDetails from '@/pages/ProjectDetails';
import Services from '@/pages/Services';
import Education from '@/pages/Education';
import Contact from '@/pages/Contact';
import NotFound from '@/pages/NotFound';

function RouteShell({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

function AppRoutes() {
  const location = useLocation();

  return (
    <>
      <Loader />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route element={<MainLayout />}>
            <Route index element={<RouteShell><Home /></RouteShell>} />
            <Route path="about" element={<RouteShell><About /></RouteShell>} />
            <Route path="skills" element={<RouteShell><Skills /></RouteShell>} />
            <Route path="projects" element={<RouteShell><Projects /></RouteShell>} />
            <Route path="projects/:slug" element={<RouteShell><ProjectDetails /></RouteShell>} />
            <Route path="services" element={<RouteShell><Services /></RouteShell>} />
            <Route path="education" element={<RouteShell><Education /></RouteShell>} />
            <Route path="contact" element={<RouteShell><Contact /></RouteShell>} />
            <Route path="*" element={<RouteShell><NotFound /></RouteShell>} />
          </Route>
          <Route path="/home" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default AppRoutes;