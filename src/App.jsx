// src/App.jsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  ShoppingBag, User, Store, Search, Sun, Moon, 
  Sparkles, Menu, X, Heart, ShieldCheck, Mail
} from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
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

// کامپوننت هدر اصلی برای دسکتاپ و موبایل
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        
        {/* برند و لوگو */}
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-[#7C3AED] rounded-xl text-white shadow-md shadow-purple-500/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-lg sm:text-xl font-black text-[#0F172A] dark:text-white tracking-tight">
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
                  className={`px-3.5 py-2 rounded-xl transition-colors ${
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

        {/* دکمه‌های اکشن سمت چپ */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* تغییر تم */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#130E2A] text-[#0F172A] dark:text-purple-300 border border-slate-200/60 dark:border-purple-500/20 hover:scale-105 transition-all"
            aria-label="تغییر تم"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#7C3AED]" />}
          </button>

          {/* لینک پنل فروشندگان */}
          <Link
            to="/seller"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-[#7C3AED] dark:text-purple-300 bg-purple-50 dark:bg-purple-950/50 border border-purple-200 dark:border-purple-500/30 hover:bg-purple-100 transition-all"
          >
            <Store className="w-4 h-4" />
            <span>فروشنده شوید</span>
          </Link>

          {/* سبد خرید */}
          <Link
            to="/cart"
            className="relative p-2.5 rounded-xl bg-slate-100 dark:bg-[#130E2A] text-[#0F172A] dark:text-slate-200 border border-slate-200/60 dark:border-purple-500/20 hover:border-[#7C3AED] transition-all"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#7C3AED] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              ۰
            </span>
          </Link>

          {/* احراز هویت / پروفایل */}
          {user ? (
            <Link
              to="/profile"
              className="flex items-center gap-2 p-1.5 pl-3 rounded-xl bg-slate-100 dark:bg-[#130E2A] border border-slate-200/60 dark:border-purple-500/20 text-xs font-bold text-[#0F172A] dark:text-slate-100"
            >
              <div className="w-7 h-7 rounded-lg bg-[#7C3AED] text-white flex items-center justify-center font-bold">
                <User className="w-4 h-4" />
              </div>
              <span className="hidden md:inline">حساب کاربری</span>
            </Link>
          ) : (
            <button
              onClick={() => openAuthModal && openAuthModal()}
              className="bg-[#7C3AED] hover:bg-[#6D28D9] active:scale-95 text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition-all shadow-md shadow-purple-500/20"
            >
              ورود / ثبت‌نام
            </button>
          )}

          {/* همبرگر منو موبایل */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-xl text-[#64748B] dark:text-slate-300"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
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

// کامپوننت فوتر سایت
function Footer() {
  return (
    <footer className="hidden md:block bg-white dark:bg-[#090710] border-t border-slate-200/80 dark:border-purple-500/20 text-[#64748B] dark:text-slate-400 text-xs mt-16 font-medium">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-[#0F172A] dark:text-white font-black text-base">
            <Sparkles className="w-5 h-5 text-[#7C3AED]" />
            <span>پرامپتیفای</span>
          </div>
          <p className="leading-relaxed">
            بازارچه تخصصی خرید و فروش پرامپت‌های هوش مصنوعی برای تولید محتوا، کدنویسی، طراحی تصویر و کسب‌وکار.
          </p>
        </div>

        <div>
          <h4 className="font-bold text-[#0F172A] dark:text-slate-200 text-sm mb-3">دسترسی سریع</h4>
          <ul className="space-y-2">
            <li><Link to="/categories" className="hover:text-[#7C3AED]">دسته‌بندی پرامپت‌ها</Link></li>
            <li><Link to="/search" className="hover:text-[#7C3AED]">جستجوی پیشرفته</Link></li>
            <li><Link to="/seller" className="hover:text-[#7C3AED]">کسب درآمد / کسب پنل فروشندگی</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-[#0F172A] dark:text-slate-200 text-sm mb-3">پشتیبانی</h4>
          <ul className="space-y-2">
            <li><Link to="/contact" className="hover:text-[#7C3AED]">تماس با ما</Link></li>
            <li><a href="#" className="hover:text-[#7C3AED]">قوانین و مقررات</a></li>
            <li><a href="#" className="hover:text-[#7C3AED]">حریم خصوصی</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-[#0F172A] dark:text-slate-200 text-sm mb-3">امنیت خرید</h4>
          <p className="leading-relaxed mb-3">
            تمامی پرامپت‌ها قبل از انتشار بررسی شده و تست خروجی کامل دریافت می‌کنند.
          </p>
          <div className="flex items-center gap-2 text-emerald-500 font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>ضمانت کیفیت خروجی</span>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-100 dark:border-purple-500/10 py-4 text-center text-[11px]">
        کلیه حقوق این وب‌سایت متعلق به پرامپتیفای می‌باشد.
      </div>
    </footer>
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