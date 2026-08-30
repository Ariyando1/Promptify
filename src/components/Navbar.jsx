// src/components/Navbar.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Sparkles, Menu, X, User, ShoppingCart, Sun, Moon,
  Store, Home, Grid, Search, PhoneCall, LogIn 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#090710]/95 backdrop-blur-md border-b border-purple-500/20 text-white select-none">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2">
        
        {/* راست: لوگو + منوی دسکتاپ */}
        <div className="flex items-center gap-6 shrink-0">
          <Link to="/" className="flex items-center gap-2 shrink-0 cursor-pointer">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-purple-500/20">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <span className="font-black text-sm sm:text-lg text-white tracking-tight">
              پرامپتیفای
            </span>
          </Link>

          {/* منوی دسکتاپ */}
          <nav className="hidden lg:flex items-center gap-1 text-xs sm:text-sm font-medium text-slate-300">
            <Link to="/" className="px-2.5 py-1.5 hover:text-white transition-colors cursor-pointer">صفحه اصلی</Link>
            <Link to="/categories" className="px-2.5 py-1.5 hover:text-white transition-colors cursor-pointer">دسته‌بندی‌ها</Link>
            <Link to="/search" className="px-2.5 py-1.5 hover:text-white transition-colors cursor-pointer">جستجو</Link>
            <Link to="/contact" className="px-2.5 py-1.5 bg-purple-950/60 border border-purple-500/30 text-purple-300 rounded-xl hover:bg-purple-900/60 transition-colors cursor-pointer">تماس با ما</Link>
          </nav>
        </div>

        {/* چپ: ابزارها + دکمه ورود/ثبت‌نام (لینک واقعی و کامپکت) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          
          {/* دکمه تغییر تم */}
          <button 
            type="button"
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-1.5 sm:p-2 text-slate-300 hover:text-white rounded-xl hover:bg-purple-950/50 transition-colors shrink-0 cursor-pointer"
          >
            {isDarkMode ? <Sun className="w-4 h-4 sm:w-5 sm:h-5" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5" />}
          </button>

          {/* دکمه فروشنده شوید */}
          <Link 
            to="/seller" 
            className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-purple-500/30 text-xs font-bold text-slate-200 hover:bg-purple-900/30 transition-all shrink-0 cursor-pointer"
          >
            <Store className="w-4 h-4 text-purple-400" />
            <span>فروشنده شوید</span>
          </Link>

          {/* سبد خرید */}
          <Link
            to="/cart"
            className="p-1.5 sm:p-2 text-slate-300 hover:text-white rounded-xl hover:bg-purple-950/50 transition-colors relative shrink-0 cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-purple-500 rounded-full"></span>
          </Link>

          {/* دکمه ورود / ثبت‌نام - با قابلیت کلیک ۱۰۰٪ تضمینی و هدایت مستقیم */}
          {user ? (
            <button
              type="button"
              onClick={() => navigate('/profile')}
              className="flex items-center gap-1.5 bg-purple-950/60 border border-purple-500/30 text-white px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold hover:bg-purple-900/50 transition-all shrink-0 cursor-pointer"
            >
              <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-400" />
              <span className="hidden sm:inline">{user.name || 'پروفایل'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="bg-[#7C3AED] hover:bg-[#6D28D9] active:scale-95 text-white font-bold text-[11px] sm:text-xs px-2.5 sm:px-3.5 py-1.5 rounded-xl transition-all shadow-md shadow-purple-600/20 shrink-0 whitespace-nowrap inline-flex items-center justify-center gap-1 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5 lg:hidden" />
              <span className="hidden lg:inline">ورود / ثبت‌نام</span>
              <span className="lg:hidden">ورود</span>
            </button>
          )}

          {/* دکمه همبرگری */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-1.5 sm:p-2 text-slate-300 hover:text-white rounded-xl hover:bg-purple-950/50 transition-colors shrink-0 cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>
      </div>

      {/* منوی کشویی موبایل */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-purple-500/20 bg-[#090710] px-4 pt-3 pb-6 space-y-2">
          <nav className="flex flex-col space-y-1 text-xs sm:text-sm font-medium">
            <Link 
              to="/" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-purple-950/50 text-slate-200 cursor-pointer"
            >
              <Home className="w-4 h-4 text-purple-400" />
              <span>صفحه اصلی</span>
            </Link>
            <Link 
              to="/categories" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-purple-950/50 text-slate-200 cursor-pointer"
            >
              <Grid className="w-4 h-4 text-purple-400" />
              <span>دسته‌بندی‌ها</span>
            </Link>
            <Link 
              to="/search" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-purple-950/50 text-slate-200 cursor-pointer"
            >
              <Search className="w-4 h-4 text-purple-400" />
              <span>جستجو</span>
            </Link>
            <Link 
              to="/contact" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-purple-950/50 text-slate-200 cursor-pointer"
            >
              <PhoneCall className="w-4 h-4 text-purple-400" />
              <span>تماس با ما</span>
            </Link>
            <Link 
              to="/seller" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-purple-950/50 text-purple-300 font-bold cursor-pointer"
            >
              <Store className="w-4 h-4 text-purple-400" />
              <span>فروشنده شوید</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}