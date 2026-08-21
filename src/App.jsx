
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import AuthModal from './components/AuthModal';
import MobileBottomNav from './components/MobileBottomNav';


import Home from './pages/Home';
import Categories from './pages/Categories';
import SearchPage from './pages/SearchPage';
import PromptDetails from './pages/PromptDetails';
import Cart from './pages/Cart';
import SellerPanel from './pages/SellerPanel';
import Profile from './pages/Profile';
import ContactUs from './pages/ContactUs';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="pb-16 md:pb-0 min-h-screen bg-slate-50 font-sans text-slate-800 dir-rtl">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/prompt/:id" element={<PromptDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/seller/*" element={<SellerPanel />} />
            <Route path="/profile/*" element={<Profile />} />
            <Route path="/contact" element={<ContactUs />} />
          </Routes>

         
          <AuthModal />
          <MobileBottomNav />
        </div>
      </Router>
    </AuthProvider>
  );
}