// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowUpRight,
  Mail,
  Phone,
  ArrowUp,
  Search
} from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categories = [
    'کدنویسی',
    'طراحی و تصویر',
    'بازاریابی',
    'نویسندگی',
    'تحلیل داده',
  ];

  return (
    <footer
      dir="rtl"
      className="relative w-full bg-white dark:bg-[#08060F] text-slate-800 dark:text-slate-100 border-t border-slate-200/80 dark:border-[#7C3AED]/20 pt-8 sm:pt-10 md:pt-12 lg:pt-14 xl:pt-16 pb-6 sm:pb-8 transition-colors duration-300 font-sans overflow-hidden"
    >
      {/* Glow Effect پس‌زمینه */}
      <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-[250px] xs:w-[350px] sm:w-[450px] md:w-[550px] lg:w-[650px] h-[120px] sm:h-[180px] bg-[#7C3AED]/10 blur-[90px] sm:blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20 relative z-10">

        {/* ========================= شبکه‌بندی ستون‌های فوتر ========================= */}
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6 xs:gap-8 sm:gap-10 md:gap-8 lg:gap-10 pb-8 sm:pb-10 md:pb-12 border-b border-slate-200/80 dark:border-[#7C3AED]/15 text-center xs:text-right">

          {/* ستون اول (راست): صفحات اصلی */}
          <div className="space-y-2.5 xs:space-y-3 sm:space-y-4 flex flex-col items-center xs:items-start">
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-200 uppercase tracking-wider">
              صفحات اصلی
            </h4>
            <ul className="space-y-2 xs:space-y-2.5 text-xs sm:text-sm font-medium flex flex-col items-center xs:items-start">
              <li>
                <Link
                  to="/"
                  onClick={scrollToTop}
                  className="text-slate-500 dark:text-slate-400 hover:text-[#7C3AED] dark:hover:text-[#7C3AED] transition-colors inline-flex items-center gap-1 group"
                >
                  <span>صفحه اصلی</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-all text-[#7C3AED]" />
                </Link>
              </li>
              <li>
                <Link
                  to="/explore"
                  onClick={scrollToTop}
                  className="text-slate-500 dark:text-slate-400 hover:text-[#7C3AED] dark:hover:text-[#7C3AED] transition-colors inline-flex items-center gap-1 group"
                >
                  <span>کاوش پرامپت‌ها</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-all text-[#7C3AED]" />
                </Link>
              </li>
              {/* لینک‌شده به صفحه جست‌وجو (/search) */}
              <li>
                <Link
                  to="/search"
                  onClick={scrollToTop}
                  className="text-slate-500 dark:text-slate-400 hover:text-[#7C3AED] dark:hover:text-[#7C3AED] transition-colors inline-flex items-center gap-1.5 group"
                >
                  <Search className="w-3.5 h-3.5 text-[#7C3AED]" />
                  <span>جست‌وجوی پرامپت‌ها</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-all text-[#7C3AED]" />
                </Link>
              </li>
            </ul>
          </div>

          {/* ستون دوم: دسته‌بندی‌ها */}
          <div className="space-y-2.5 xs:space-y-3 sm:space-y-4 flex flex-col items-center xs:items-start">
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-200 uppercase tracking-wider">
              دسته‌بندی‌ها
            </h4>
            <ul className="space-y-2 xs:space-y-2.5 text-xs sm:text-sm font-medium flex flex-col items-center xs:items-start">
              {categories.map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/explore?category=${encodeURIComponent(cat)}`}
                    onClick={scrollToTop}
                    className="text-slate-500 dark:text-slate-400 hover:text-[#7C3AED] dark:hover:text-[#7C3AED] transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ستون سوم: ارتباط با ما (ایمیل، تلفن، تلگرام) */}
          <div className="space-y-2.5 xs:space-y-3 sm:space-y-4 flex flex-col items-center xs:items-start">
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-200 uppercase tracking-wider">
              ارتباط با ما
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
              راه‌های ارتباطی و شبکه‌های اجتماعی:
            </p>
            
            <div className="flex items-center justify-center xs:justify-start gap-2 sm:gap-2.5 pt-1">
              <a
                href="mailto:promptify.admin@gmail.com"
                aria-label="Email"
                title="promptify.admin@gmail.com"
                className="w-9 h-9 xs:w-10 xs:h-10 rounded-xl bg-slate-100 dark:bg-[#120E24] text-slate-600 dark:text-slate-300 hover:bg-[#7C3AED] hover:text-white dark:hover:bg-[#7C3AED] dark:hover:text-white transition-all flex items-center justify-center border border-slate-200/60 dark:border-[#7C3AED]/20 shadow-sm group active:scale-95"
              >
                <Mail className="w-4 h-4 xs:w-5 xs:h-5 transition-colors" />
              </a>

              <a
                href="tel:02191000000"
                aria-label="Phone"
                title="۰۲۱-۹۱۰۰OOOO"
                className="w-9 h-9 xs:w-10 xs:h-10 rounded-xl bg-slate-100 dark:bg-[#120E24] text-slate-600 dark:text-slate-300 hover:bg-[#7C3AED] hover:text-white dark:hover:bg-[#7C3AED] dark:hover:text-white transition-all flex items-center justify-center border border-slate-200/60 dark:border-[#7C3AED]/20 shadow-sm group active:scale-95"
              >
                <Phone className="w-4 h-4 xs:w-5 xs:h-5 transition-colors" />
              </a>

              <a
                href="https://t.me/Promptify_Admin"
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
                title="@Promptify_Admin"
                className="w-9 h-9 xs:w-10 xs:h-10 rounded-xl bg-slate-100 dark:bg-[#120E24] text-slate-600 dark:text-slate-300 hover:bg-[#7C3AED] hover:text-white dark:hover:bg-[#7C3AED] dark:hover:text-white transition-all flex items-center justify-center border border-slate-200/60 dark:border-[#7C3AED]/20 shadow-sm group active:scale-95"
              >
                <svg
                  className="w-4 h-4 xs:w-5 xs:h-5 fill-slate-600 dark:fill-slate-300 group-hover:fill-white transition-colors"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-1.96 1.25-5.54 3.69-.52.36-1 .53-1.42.52-.47-.01-1.37-.26-2.03-.48-.82-.27-1.47-.42-1.42-.88.03-.24.37-.49 1.02-.75 3.99-1.74 6.66-2.89 8.01-3.45 3.82-1.59 4.61-1.87 5.13-1.88.11 0 .37.03.54.17.14.12.18.28.2.45-.01.06.01.24 0 .38z" />
                </svg>
              </a>
            </div>
          </div>

          {/* ستون چهارم (انتهای چپ): درباره برند */}
          <div className="space-y-3 sm:space-y-4 flex flex-col items-center xs:items-start col-span-1 xs:col-span-2 md:col-span-1">
            <div className="flex items-center gap-2">
              <span className="text-lg xs:text-xl font-black text-slate-900 dark:text-white tracking-tight">
                Promptify
              </span>
              <Sparkles className="w-4 h-4 text-[#7C3AED] shrink-0" />
            </div>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium max-w-sm text-center xs:text-right">
              بازارچه تخصصی خرید و فروش پرامپت‌های هوش مصنوعی. بهترین دستورات کاربردی برای ChatGPT، Midjourney، Claude و DeepSeek.
            </p>
          </div>

        </div>

        {/* ========================= کپی‌رایت و بازگشت به بالا ========================= */}
        <div className="pt-6 sm:pt-8 flex flex-col xs:flex-row items-center justify-between gap-4 text-center xs:text-right">
          <p className="text-[11px] xs:text-xs font-semibold text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} <span className="text-[#7C3AED] font-bold">Promptify</span> — تمامی حقوق برای پلتفرم بازارچه پرامپت محفوظ است.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 sm:gap-2 text-[11px] xs:text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-[#7C3AED] dark:hover:text-[#7C3AED] transition-colors bg-slate-100 dark:bg-[#120E24] px-3.5 sm:px-4 py-2 rounded-xl border border-slate-200/80 dark:border-[#7C3AED]/20 group shadow-sm active:scale-95"
          >
            <span>بازگشت به بالا</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}