import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { StoreProvider } from './context/StoreContext';
import { MainLayout } from './layouts/MainLayout';
import { RouteLoader } from './components/RouteLoader';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { LookbookPage } from './pages/LookbookPage';
import { OurStoryPage } from './pages/OurStoryPage';
import { CartPage } from './pages/CartPage';
import { WishlistPage } from './pages/WishlistPage';
import { SearchPage } from './pages/SearchPage';
import { AccountPage } from './pages/AccountPage';
import { ContactPage } from './pages/ContactPage';
import { PolicyPage } from './pages/PolicyPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setBooting(false), 750);
    return () => clearTimeout(t);
  }, []);

  return (
    <StoreProvider>
      <AnimatePresence>{booting && <RouteLoader fullScreen />}</AnimatePresence>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/product/:slug" element={<ProductDetailsPage />} />
            <Route path="/collections" element={<CollectionsPage />} />
            <Route path="/collections/:slug" element={<CollectionsPage />} />
            <Route path="/lookbook" element={<LookbookPage />} />
            <Route path="/our-story" element={<OurStoryPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/policies/shipping" element={<PolicyPage type="shipping" />} />
            <Route path="/policies/returns" element={<PolicyPage type="returns" />} />
            <Route path="/policies/privacy" element={<PolicyPage type="privacy" />} />
            <Route path="/policies/terms" element={<PolicyPage type="terms" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  );
}
