import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import QuoteDrawer from './components/QuoteDrawer';
import QuoteToast from './components/QuoteToast';
import ScrollToTop from './components/ScrollToTop';
import SearchModal from './components/SearchModal';
import { QuoteProvider } from './context/QuoteContext';
import HomePage from './pages/Home';
import ProductDetailPage from './pages/ProductDetail';
import ShopCatalogPage from './pages/ShopCatalog';

export default function App() {
  return (
    <BrowserRouter>
      <QuoteProvider>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-surface text-on-surface">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopCatalogPage />} />
            <Route path="/product" element={<ProductDetailPage />} />
            <Route path="/product/:slug" element={<ProductDetailPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Footer />
        </div>
        <QuoteDrawer />
        <SearchModal />
        <QuoteToast />
      </QuoteProvider>
    </BrowserRouter>
  );
}
