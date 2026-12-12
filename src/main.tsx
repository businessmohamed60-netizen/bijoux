import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App'
import Home from './pages/Home'
import ProductPage from './pages/ProductPage'
import Diamonds from './pages/Diamonds'
import Jewelry from './pages/Jewelry'
import Bespoke from './pages/Bespoke'
import Maison from './pages/Maison'
import Guide from './pages/Guide'
import Faq from './pages/Faq'
import Contact from './pages/Contact'
import Admin from './pages/Admin'
import AdminLogin from './pages/AdminLogin'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Home />} />
          <Route path="produit/:id" element={<ProductPage />} />
          <Route path="diamants" element={<Diamonds />} />
          <Route path="bijoux" element={<Jewelry />} />
          <Route path="sur-mesure" element={<Bespoke />} />
          <Route path="la-maison" element={<Maison />} />
          <Route path="guide" element={<Guide />} />
          <Route path="faq" element={<Faq />} />
          <Route path="contact" element={<Contact />} />
          <Route path="admin" element={<Admin />} />
          <Route path="admin/login" element={<AdminLogin />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
