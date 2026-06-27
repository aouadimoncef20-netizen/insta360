import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import './App.css';
import Header from './components/Header';
import BackToTop from './components/BackToTop';
import LoadingScreen from './components/LoadingScreen';

const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const App: React.FC = () => {
  return (
    <HelmetProvider>
      <Helmet>
        <title>Insta360 X4 — 8K 360° Action Camera</title>
        <meta name="description" content="Capture action in 8K absolute clarity with Insta360 X4. FlowState stabilization, AI editing, and rugged waterproof design." />
        <meta property="og:title" content="Insta360 X4 — 8K 360° Action Camera" />
        <meta property="og:description" content="Capture action in 8K absolute clarity." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Insta360 X4 — 8K 360° Action Camera" />
        <meta name="twitter:description" content="Capture action in 8K absolute clarity." />
      </Helmet>
      <BrowserRouter>
        <Header />
        <BackToTop />
        <Suspense fallback={<LoadingScreen />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </HelmetProvider>
  );
};

export default App;
