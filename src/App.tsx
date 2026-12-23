import { CurrencyArea } from '@/components/CurrencySwitch';
import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from '@/lib/cart';
import { AuthProvider } from '@/lib/auth';
import { LangProvider } from '@/lib/i18n';
import { RefonteShell } from '@/refonte/Shell';
import { HomeContentProvider } from '@/refonte/content';
import '@/refonte/refonte.css';
import { Seo } from '@/components/Seo';
import { InstallApp } from '@/components/InstallApp';
import { HomePage } from '@/pages/HomePage';
import { CollectionPage } from '@/pages/CollectionPage';
import { DiamondDetailPage } from '@/pages/DiamondDetailPage';
import { FaqPage } from '@/pages/FaqPage';
import { ContactPage } from '@/pages/ContactPage';
import { CheckoutPage } from '@/pages/CheckoutPage';
import { CreateJewelryPage } from '@/pages/CreateJewelryPage';
import { GuidePage } from '@/pages/GuidePage';
import { JournalPage } from '@/pages/JournalPage';
import { PhilosophyPage } from '@/philosophie/PhilosophiePage';
import { MerchantPage } from '@/pages/MerchantPage';
import { AdminPage } from '@/pages/AdminPage';
import { CmsPublicPage, CmsPageOrFallback } from '@/pages/AdminCms';
import { useParams } from 'react-router-dom';

const StudioPage = lazy(() => import('@/pages/StudioPage').then((m) => ({ default: m.StudioPage })));

function CmsRoute() { const { slug = '' } = useParams(); return <CmsPublicPage slug={slug} />; }

export default function App() {
  return (
    <BrowserRouter>
      <LangProvider>
        <AuthProvider>
          <CartProvider>
          <div className="min-h-screen bg-[#f8f6f0] flex flex-col">
            <Seo />
            <CurrencyArea><HomeContentProvider><RefonteShell>
              <Routes>
                <Route path="/" element={<CmsPageOrFallback slug="accueil"><HomePage /></CmsPageOrFallback>} />
                <Route path="/collection" element={<CmsPageOrFallback slug="collection"><CollectionPage /></CmsPageOrFallback>} />
                <Route path="/diamond/:stockId" element={<DiamondDetailPage />} />
                <Route path="/creer-votre-bijou" element={<CmsPageOrFallback slug="creer-votre-bijou"><CreateJewelryPage /></CmsPageOrFallback>} />
                <Route path="/studio" element={<Suspense fallback={<div className="min-h-[60vh]" />}><StudioPage /></Suspense>} />
                <Route path="/guide" element={<CmsPageOrFallback slug="guide"><GuidePage /></CmsPageOrFallback>} />
                <Route path="/journal" element={<CmsPageOrFallback slug="journal"><JournalPage /></CmsPageOrFallback>} />
                <Route path="/philosophie" element={<CmsPageOrFallback slug="philosophie"><PhilosophyPage /></CmsPageOrFallback>} />
                <Route path="/devenir-marchand" element={<CmsPageOrFallback slug="devenir-marchand"><MerchantPage /></CmsPageOrFallback>} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="/page/:slug" element={<CmsRoute />} />
                <Route path="/faq" element={<CmsPageOrFallback slug="faq"><FaqPage /></CmsPageOrFallback>} />
                <Route path="/contact" element={<CmsPageOrFallback slug="contact"><ContactPage /></CmsPageOrFallback>} />
                <Route path="/commander" element={<CheckoutPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </RefonteShell></HomeContentProvider></CurrencyArea>
            <InstallApp />
          </div>
          </CartProvider>
        </AuthProvider>
      </LangProvider>
    </BrowserRouter>
  );
}
