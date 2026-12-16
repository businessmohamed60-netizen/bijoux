import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from '@/lib/cart';
import { AuthProvider } from '@/lib/auth';
import { LangProvider } from '@/lib/i18n';
import { Seo } from '@/components/Seo';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { InstallApp } from '@/components/InstallApp';
import { CartDrawer } from '@/components/CartDrawer';
import { HomePage } from '@/pages/HomePage';
import { CollectionPage } from '@/pages/CollectionPage';
import { DiamondDetailPage } from '@/pages/DiamondDetailPage';
import { FaqPage } from '@/pages/FaqPage';
import { ContactPage } from '@/pages/ContactPage';
import { CheckoutPage } from '@/pages/CheckoutPage';
import { CreateJewelryPage } from '@/pages/CreateJewelryPage';
import { GuidePage } from '@/pages/GuidePage';
import { JournalPage } from '@/pages/JournalPage';
import { PhilosophyPage } from '@/pages/PhilosophyPage';
import { MerchantPage } from '@/pages/MerchantPage';
import { AdminPage } from '@/pages/AdminPage';

export default function App() {
  return (
    <BrowserRouter>
      <LangProvider>
        <AuthProvider>
          <CartProvider>
          <div className="min-h-screen bg-[#f8f6f0] flex flex-col">
            <Seo />
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/collection" element={<CollectionPage />} />
                <Route path="/diamond/:stockId" element={<DiamondDetailPage />} />
                <Route path="/creer-votre-bijou" element={<CreateJewelryPage />} />
                <Route path="/guide" element={<GuidePage />} />
                <Route path="/journal" element={<JournalPage />} />
                <Route path="/philosophie" element={<PhilosophyPage />} />
                <Route path="/devenir-marchand" element={<MerchantPage />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="/faq" element={<FaqPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/commander" element={<CheckoutPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </main>
            <Footer />
            <CartDrawer />
            <InstallApp />
          </div>
          </CartProvider>
        </AuthProvider>
      </LangProvider>
    </BrowserRouter>
  );
}
