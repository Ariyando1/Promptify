// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-white dark:bg-[#090710] text-[#0F172A] dark:text-slate-100 border-t border-slate-200/80 dark:border-purple-500/20 pt-10 sm:pt-12 md:pt-16 pb-6 sm:pb-8 dir-rtl font-sans transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-24">
        
        {/* شبکه‌بندی ستون‌های فوتر */}
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 md:gap-8 lg:gap-12 pb-10 sm:pb-12 border-b border-slate-200/80 dark:border-purple-500/15">
          
          {/* ستون اول: درباره برند */}
          <div className="space-y-3 sm:space-y-4 xs:col-span-2 md:col-span-1">
            <div className="flex items-center gap-2">
              <span className="text-lg sm:text-xl font-black text-[#0F172A] dark:text-white tracking-tight">
                Promptify
              </span>
              <Sparkles className="w-4 h-4 text-[#7C3AED] dark:text-purple-400 shrink-0" />
            </div>
            <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 leading-relaxed font-medium">
              بازارچه تخصصی خرید و فروش پرامپت‌های هوش مصنوعی. بهترین دستورات کاربردی برای ChatGPT، Midjourney، Claude و بیشتر.
            </p>
          </div>

          {/* ستون دوم: دسترسی سریع */}
          <div className="space-y-3 sm:space-y-4">
            <h4 className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-slate-200 uppercase tracking-wider">
              دسترسی سریع
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm font-medium">
              <li>
                <Link 
                  to="/" 
                  className="text-[#64748B] dark:text-slate-400 hover:text-[#7C3AED] dark:hover:text-purple-400 transition-colors inline-flex items-center gap-1 group"
                >
                  <span>صفحه اصلی</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#7C3AED] dark:text-purple-400" />
                </Link>
              </li>
              <li>
                <Link 
                  to="/create" 
                  className="text-[#64748B] dark:text-slate-400 hover:text-[#7C3AED] dark:hover:text-purple-400 transition-colors inline-flex items-center gap-1 group"
                >
                  <span>ثبت پرامپت جدید</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#7C3AED] dark:text-purple-400" />
                </Link>
              </li>
            </ul>
          </div>

          {/* ستون سوم: مدل‌های AI */}
          <div className="space-y-3 sm:space-y-4">
            <h4 className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-slate-200 uppercase tracking-wider">
              مدل‌های هوش مصنوعی
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm font-medium text-[#64748B] dark:text-slate-400">
              <li className="hover:text-[#0F172A] dark:hover:text-slate-200 transition-colors">ChatGPT</li>
              <li className="hover:text-[#0F172A] dark:hover:text-slate-200 transition-colors">Midjourney</li>
              <li className="hover:text-[#0F172A] dark:hover:text-slate-200 transition-colors">Claude</li>
              <li className="hover:text-[#0F172A] dark:hover:text-slate-200 transition-colors">DALL-E</li>
            </ul>
          </div>

          {/* ستون چهارم: درباره پروژه */}
          <div className="space-y-3 sm:space-y-4">
            <h4 className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-slate-200 uppercase tracking-wider">
              درباره پروژه
            </h4>
            <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 leading-relaxed font-medium">
              پروژه و MVP ورژن اول پرامپتیفای
            </p>
          </div>

        </div>

        {/* خط کپی‌رایت انتهای فوتر */}
        <div className="pt-6 sm:pt-8 text-center">
          <p className="text-[11px] sm:text-xs font-semibold text-[#64748B] dark:text-slate-500">
            © {new Date().getFullYear()} Promptify — طراحی و توسعه برای پروژه تمرینی
          </p>
        </div>

      </div>
    </footer>
  );
}