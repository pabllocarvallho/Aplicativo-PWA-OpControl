
import React from 'react';
import { Route, Routes, BrowserRouter as Router, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext.jsx';
import ProtectedRoute from '@/components/ProtectedRoute.jsx';
import ScrollToTop from '@/components/ScrollToTop.jsx';
import HomePage from '@/pages/HomePage.jsx';
import NovaOperacaoPage from '@/pages/NovaOperacaoPage.jsx';
import OperationDetailPage from '@/pages/OperationDetailPage.jsx';
import HistoricoPage from '@/pages/HistoricoPage.jsx';
import RelatorioPage from '@/pages/RelatorioPage.jsx';
import LoginPage from '@/pages/LoginPage.jsx';
import SignupPage from '@/pages/SignupPage.jsx';
import { Toaster } from '@/components/ui/sonner';

function App() {
  return (
    <Router>
      <AuthProvider>
        <ScrollToTop />
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <HomePage />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/nova-operacao"
            element={
              <ProtectedRoute>
                <NovaOperacaoPage />
              </ProtectedRoute>
            }
          />
          
          {/* Legacy route catch-all redirect */}
          <Route path="/novo-lote" element={<Navigate to="/" replace />} />

          <Route
            path="/operacao/:id"
            element={
              <ProtectedRoute>
                <OperationDetailPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/historico"
            element={
              <ProtectedRoute>
                <HistoricoPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/relatorio"
            element={
              <ProtectedRoute>
                <RelatorioPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="*"
            element={
              <div className="min-h-screen flex items-center justify-center bg-background">
                <div className="text-center">
                  <h1 className="text-4xl font-bold mb-4">404</h1>
                  <p className="text-muted-foreground mb-6">Página não encontrada</p>
                  <a href="/" className="text-primary hover:underline">
                    Voltar ao início
                  </a>
                </div>
              </div>
            }
          />
        </Routes>
        <Toaster theme="dark" position="bottom-right" />
      </AuthProvider>
    </Router>
  );
}

export default App;
