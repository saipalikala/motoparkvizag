import { Routes, Route } from 'react-router-dom';
import Nav from './components/layout/Nav.jsx';
import Footer from './components/layout/Footer.jsx';
import MotoBuddy from './components/assistant/MotoBuddy.jsx';
import useLenis from './hooks/useLenis.js';

import Home from './pages/Home.jsx';
import Store from './pages/Store.jsx';
import Product from './pages/Product.jsx';
import Category from './pages/Category.jsx';
import Brands from './pages/Brands.jsx';
import Brand from './pages/Brand.jsx';
import Collections from './pages/Collections.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import Wishlist from './pages/Wishlist.jsx';
import Account from './pages/Account.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  useLenis();

  return (
    <>
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/store" element={<Store />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/category/:slug" element={<Category />} />
          <Route path="/brands" element={<Brands />} />
          <Route path="/brand/:slug" element={<Brand />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/account" element={<Account />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <MotoBuddy />
    </>
  );
}
