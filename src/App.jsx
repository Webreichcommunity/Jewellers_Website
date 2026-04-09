import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './Components/Layout';
import SplashScreen from './Components/SplashScreen';
import ScrollToTop from './Components/ScrollToTop';
import AboutPage from './Pages/AboutPage';
import CollectionsPage from './Pages/CollectionsPage';
import ContactPage from './Pages/ContactPage';
import GalleryPage from './Pages/GalleryPage';
import HomePage from './Pages/HomePage';
import InvestmentsPage from './Pages/InvestmentsPage';
import './App.css';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowSplash(false);
    }, 1800);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <ScrollToTop />
      <AnimatePresence>{showSplash ? <SplashScreen visible={showSplash} /> : null}</AnimatePresence>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="collections" element={<CollectionsPage />} />
          <Route path="investments" element={<InvestmentsPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
