import React, { Suspense, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';

// Components
import ModernSidebar from './components/Navigation/ModernSidebar';
import AdvancedParticles from './components/3D/AdvancedParticles';
import Loader3D from './components/UI/Loader3D';
import PageTransition from './components/UI/PageTransition';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Blog from './pages/Blog';
import Contact from './pages/Contact';

import './styles/App.css';

// Route wrapper component for transitions
const RouteWrapper = ({ children }) => {
  const location = useLocation();
  
  return (
    <PageTransition pathname={location.pathname}>
      {children}
    </PageTransition>
  );
};

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  if (isLoading && isLoaded) {
    return <Loader3D onComplete={handleLoadingComplete} />;
  }

  return (
    <div className="App">
      <Router>
        {/* Advanced 3D Background Canvas - Fixed position */}
        <div className="fixed inset-0 -z-10">
          <Canvas 
            camera={{ position: [0, 0, 10], fov: 75 }}
            style={{ background: 'transparent' }}
          >
            <Suspense fallback={null}>
              <AdvancedParticles />
            </Suspense>
          </Canvas>
        </div>

        {/* Modern Sidebar Navigation */}
        <ModernSidebar />

        {/* Main Content with Transitions */}
        <main className="relative z-10 min-h-screen">
          <Routes>
            <Route path="/" element={
              <RouteWrapper>
                <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="loading-spinner"></div></div>}>
                  <Home />
                </Suspense>
              </RouteWrapper>
            } />
            <Route path="/about" element={
              <RouteWrapper>
                <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="loading-spinner"></div></div>}>
                  <About />
                </Suspense>
              </RouteWrapper>
            } />
            <Route path="/skills" element={
              <RouteWrapper>
                <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="loading-spinner"></div></div>}>
                  <Skills />
                </Suspense>
              </RouteWrapper>
            } />
            <Route path="/projects" element={
              <RouteWrapper>
                <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="loading-spinner"></div></div>}>
                  <Projects />
                </Suspense>
              </RouteWrapper>
            } />
            <Route path="/blog" element={
              <RouteWrapper>
                <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="loading-spinner"></div></div>}>
                  <Blog />
                </Suspense>
              </RouteWrapper>
            } />
            <Route path="/contact" element={
              <RouteWrapper>
                <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><div className="loading-spinner"></div></div>}>
                  <Contact />
                </Suspense>
              </RouteWrapper>
            } />
          </Routes>
        </main>
      </Router>
    </div>
  );
}

export default App;