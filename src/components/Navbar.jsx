// src/components/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Sparkles } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-40 w-full bg-[#FAFAFC]/90 dark:bg-[#090710]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-purple-500/20 dir-rtl transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-24 h-16 sm:h-20 flex items-center justify-between gap-4">
        
        {/* برند و لوگوی سایت */}
        <Link 
          to="/" 
          className="flex items-center gap-2 group transition-transform active:scale-95"
        >
          <span className="text-xl sm:text-2xl font-black text-[#0F172A] dark:text-white tracking-tight">
            Promptify
          </span>
          <Sparkles className="w-5 h-5 text-[#7C3AED] dark:text-purple-400 group-hover:rotate-12 transition-transform duration-300 shrink-0" />
        </Link>

        {/* لینک‌ها و دکمه اکشن */}
        <div className="flex items-center gap-3 sm:gap-6">
          <Link 
            to="/" 
            className="text-xs sm:text-sm font-bold text-[#64748B] dark:text-slate-300 hover:text-[#7C3AED] dark:hover:text-purple-400 transition-colors"
          >
            صفحه اصلی
          </Link>

          <Link 
            to="/create" 
            className="inline-flex items-center gap-1.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold text-xs sm:text-sm px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl transition-all shadow-md shadow-purple-500/20 active:scale-95"
          >
            <Plus className="w-4 h-4 shrink-0" />
            <span>ثبت پرامپت جدید</span>
          </Link>
        </div>

      </div>
    </nav>
  );
}