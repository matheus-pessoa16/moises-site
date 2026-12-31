import React, { Suspense, lazy } from 'react';
import { Navigate, Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';

// Cada página carrega à parte: só a inicial leva a abertura em 3D.
const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const ServicosPage = lazy(() => import('./pages/ServicosPage.jsx'));
const GaleriaPage = lazy(() => import('./pages/GaleriaPage.jsx'));
const SobrePage = lazy(() => import('./pages/SobrePage.jsx'));
const ContatoPage = lazy(() => import('./pages/ContatoPage.jsx'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage.jsx'));
const TermosPage = lazy(() => import('./pages/TermosPage.jsx'));
const NaoEncontradaPage = lazy(() => import('./pages/NaoEncontradaPage.jsx'));
const TrabalheConoscoPage = lazy(() => import('./pages/TrabalheConoscoPage.jsx'));

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Suspense fallback={<div className="min-h-screen bg-background" />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/servicos" element={<ServicosPage />} />
          <Route path="/galeria" element={<GaleriaPage />} />
          <Route path="/sobre" element={<SobrePage />} />
          <Route path="/contato" element={<ContatoPage />} />
          <Route path="/privacidade" element={<PrivacyPage />} />
          <Route path="/termos" element={<TermosPage />} />
          <Route path="/trabalhe-conosco" element={<TrabalheConoscoPage />} />
          {/* endereço antigo do redesign */}
          <Route path="/prototipo" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NaoEncontradaPage />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;