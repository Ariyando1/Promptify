// src/App.jsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  ShoppingBag, User, Store, Search, Sun, Moon, 
  Sparkles, Menu, X, Heart, ShieldCheck, Mail, LogIn
} from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
import AuthModal from './components/AuthModal';
import MobileBottomNav from './components/MobileBottomNav';
import Footer from './components/Footer';
import Logo from './components/logo';
import AdminSettings from './pages/AdminSettings';

import Home from './pages/Home';
import Categories from './pages/Categories';
import SearchPage from './pages/SearchPage';
import PromptDetails from './pages/PromptDetails';
import Cart from './pages/Cart';
import SellerPanel from './pages/SellerPanel';
import Profile from './pages/Profile';
import ContactUs from './pages/ContactUs';

// کامپوننت هدر اصلی برای دسکتاپ و موبایل (اصلاح‌شده و کامپکت)
function Header({ darkMode, setDarkMode }) {
  const { user, openAuthModal } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { title: 'صفحه اصلی', path: '/' },
    { title: 'دسته‌بندی‌ها', path: '/categories' },
    { title: 'جستجو', path: '/search' },
    { title: 'تماس با ما', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-[#090710]/80 backdrop-blur-md border-b border-slate-200/80 dark:border-purple-500/20 transition-colors">
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 h-14 sm:h-20 flex items-center justify-between gap-1.5 xs:gap-2">
        
        {/* برند و لوگو */}
        <div className="flex items-center gap-2 sm:gap-6 shrink-0">
          <Link to="/" className="flex items-center gap-1.5 sm:gap-2 group shrink-0">
            <div className="p-1.5 sm:p-2 bg-[#7C3AED] rounded-lg sm:rounded-xl text-white shadow-md shadow-purple-500/20 group-hover:scale-105 transition-transform">
              <Logo />
            </div>
            <span className="text-sm sm:text-xl font-black text-[#0F172A] dark:text-white tracking-tight">
              پرامپتیفای
            </span>
          </Link>

          {/* منوی دسکتاپ */}
          <nav className="hidden md:flex items-center gap-1 font-medium text-xs sm:text-sm">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 rounded-xl transition-colors ${
                    isActive
                      ? 'text-[#7C3AED] dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40 font-bold'
                      : 'text-[#64748B] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-slate-200'
                  }`}
                >
                  {link.title}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* دکمه‌های اکشن سمت چپ (ریز شده در موبایل) */}
        <div className="flex items-center gap-1 xs:gap-1.5 sm:gap-3 shrink-0">
          
          {/* تغییر تم (ریز) */}
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className="p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl bg-slate-100 dark:bg-[#130E2A] text-[#0F172A] dark:text-purple-300 border border-slate-200/60 dark:border-purple-500/20 hover:scale-105 transition-all shrink-0 cursor-pointer"
            aria-label="تغییر تم"
          >
            {darkMode ? <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400" /> : <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7C3AED]" />}
          </button>

          {/* لینک پنل فروشندگان */}
          <Link
            to="/seller"
            className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-[#7C3AED] dark:text-purple-300 bg-purple-50 dark:bg-purple-950/50 border border-purple-200 dark:border-purple-500/30 hover:bg-purple-100 transition-all shrink-0 cursor-pointer"
          >
            <Store className="w-4 h-4" />
            <span>فروشنده شوید</span>
          </Link>

          {/* سبد خرید (ریز) */}
          <Link
            to="/cart"
            className="relative p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl bg-slate-100 dark:bg-[#130E2A] text-[#0F172A] dark:text-slate-200 border border-slate-200/60 dark:border-purple-500/20 hover:border-[#7C3AED] transition-all shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 sm:w-4 sm:h-4 bg-[#7C3AED] text-white text-[9px] sm:text-[10px] font-bold rounded-full flex items-center justify-center">
              ۰
            </span>
          </Link>

          {/* احراز هویت / پروفایل (دکمه ریز و فیکس) */}
          {user ? (
            <Link
              to="/profile"
              className="flex items-center gap-1.5 p-1 sm:p-1.5 sm:pl-3 rounded-lg sm:rounded-xl bg-slate-100 dark:bg-[#130E2A] border border-slate-200/60 dark:border-purple-500/20 text-xs font-bold text-[#0F172A] dark:text-slate-100 shrink-0 cursor-pointer"
            >
              <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-md sm:rounded-lg bg-[#7C3AED] text-white flex items-center justify-center font-bold">
                <User className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
              <span className="hidden sm:inline">حساب کاربری</span>
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => openAuthModal && openAuthModal()}
              className="bg-[#7C3AED] hover:bg-[#6D28D9] active:scale-95 text-white text-[11px] sm:text-xs font-bold px-2.5 sm:px-4 py-1.5 sm:py-2.5 rounded-lg sm:rounded-xl transition-all shadow-md shadow-purple-500/20 shrink-0 whitespace-nowrap cursor-pointer flex items-center gap-1"
            >
              <LogIn className="w-3.5 h-3.5 sm:hidden" />
              <span>ورود / ثبت‌نام</span>
            </button>
          )}

          {/* همبرگر منو موبایل */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-1.5 rounded-lg text-[#64748B] dark:text-slate-300 shrink-0 cursor-pointer"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* کشوی منوی موبایل */}
      {isMenuOpen && (
        <div className="md:hidden border-b border-slate-200 dark:border-purple-500/20 bg-white dark:bg-[#130E2A] px-4 pt-2 pb-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-medium text-[#0F172A] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-purple-900/30"
            >
              {link.title}
            </Link>
          ))}
          <Link
            to="/seller"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-bold text-[#7C3AED] dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40"
          >
            <Store className="w-4 h-4" />
            <span>فروشنده شوید</span>
          </Link>
        </div>
      )}
    </header>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-[#FAFAFC] dark:bg-[#090710] font-sans text-[#0F172A] dark:text-slate-100 dir-rtl flex flex-col justify-between selection:bg-[#7C3AED] selection:text-white transition-colors">
          
          <div>
            <Header darkMode={darkMode} setDarkMode={setDarkMode} />

            <main className="pb-20 md:pb-8">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/categories" element={<Categories />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="/prompt/:id" element={<PromptDetails />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/seller/*" element={<SellerPanel />} />
                <Route path="/profile/*" element={<Profile />} />
                <Route path="/contact" element={<ContactUs />} />
                <Route path="/admin/settings" element={<AdminSettings />} />
              </Routes>
            </main>
          </div>

          <Footer />

          {/* کامپوننت‌های گلوبال شناور */}
          <AuthModal />
          <MobileBottomNav />

        </div>
      </Router>
    </AuthProvider>
  );
}