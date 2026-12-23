import { lazy, Suspense } from 'react';
import { useLocation } from 'react-router-dom';
import AppRouter from './router.jsx';
import { usePageViews } from '@/hooks/usePageViews.js';
import ErrorBoundary from './ErrorBoundary.jsx';
import Navbar from '@/components/layout/Navbar.jsx';
import MobileBottomNav from '@/components/layout/MobileBottomNav.jsx';
import Footer from '@/components/layout/Footer.jsx';
import { CampaignProvider } from '@/features/campaigns/CampaignContext.jsx';
import { AuthProvider } from '@/contexts/AuthContext.jsx';
import { ThemeProvider } from '@/contexts/ThemeContext.jsx';
import { CartProvider } from '@/contexts/CartContext.jsx';
import { WishlistProvider } from '@/contexts/WishlistContext.jsx';
import { NavProvider } from '@/contexts/NavContext.jsx';
import { ToastProvider } from '@/contexts/ToastContext.jsx';

const AdminApp = lazy(() => import('@/features/admin/AdminApp.jsx'));

const CampaignOverlay = lazy(() =>
  import('@/features/campaigns/CampaignOverlay.jsx').catch(() => ({ default: () => null })),
);

const AssistantWidget = lazy(() =>
  import('@/features/assistant/AssistantWidget.jsx').catch(() => ({ default: () => null })),
);

export default function App() {
  const { pathname } = useLocation();
  usePageViews();

  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    return (
      <Suspense fallback={<div style={{ minHeight: '100dvh' }} aria-busy="true" aria-label="Loading admin" />}>
        <AdminApp />
      </Suspense>
    );
  }

  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <NavProvider>
              <CampaignProvider>
                <ToastProvider>
                  <a className="skip-link" href="#main">
                    Skip to content
                  </a>
                  <Navbar />
                  <main id="main" style={{ paddingTop: 'var(--nav-height)' }}>
                    <ErrorBoundary>
                      <AppRouter />
                    </ErrorBoundary>
                  </main>
                  <Footer />
                  <MobileBottomNav />
                  <Suspense fallback={null}>
                    <AssistantWidget />
                  </Suspense>
                  <Suspense fallback={null}>
                    <CampaignOverlay />
                  </Suspense>
                </ToastProvider>
              </CampaignProvider>
            </NavProvider>
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
