import React, { Suspense, lazy } from 'react';
import { Navigate, Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import ScrollToTop from './components/ScrollToTop.jsx';

// Cada página carrega à parte: só a inicial leva a abertura em 3D.
const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const ServicosPage = lazy(() => import('./pages/ServicosPage.jsx'));
const GaleriaPage = lazy(() => import('./pages/GaleriaPage.jsx'));
const SobrePage = lazy(() => import('./pages/SobrePage.jsx'));
const ContatoPage = lazy(() => import('./pages/ContatoPage.jsx'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage.jsx'));
const TermosPage = lazy(() => import('./pages/TermosPage.jsx'));
const TrabalheConoscoPage = lazy(() => import('./pages/TrabalheConoscoPage.jsx'));

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
        <p className="text-xl text-muted-foreground mb-8">Página não encontrada</p>
        <a 
          href="/" 
          className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-all duration-200"
        >
          Voltar para home
        </a>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Toaster />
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
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;