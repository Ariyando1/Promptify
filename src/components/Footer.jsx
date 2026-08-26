// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowUpRight, 
  Send, 
  MessageCircle, 
  ArrowUp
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
      className="relative w-full bg-white dark:bg-[#08060F] text-slate-800 dark:text-slate-100 border-t border-slate-200/80 dark:border-[#7C3AED]/20 pt-10 xs:pt-12 sm:pt-14 md:pt-16 pb-8 transition-colors duration-300 font-sans overflow-hidden"
    >
      {/* Glow Effect پس‌زمینه */}
      <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-[300px] xs:w-[400px] sm:w-[500px] h-[150px] xs:h-[200px] bg-[#7C3AED]/10 blur-[100px] xs:blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative z-10">
        
        {/* ========================= بخش خبرنامه (Newsletter CTA) ========================= */}
        <div className="mb-10 xs:mb-12 sm:mb-14 md:mb-16 bg-slate-50 dark:bg-[#120E24] border border-slate-200/80 dark:border-[#7C3AED]/30 rounded-2xl xs:rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl shadow-purple-500/5 backdrop-blur-md">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            
            <div className="md:col-span-7 space-y-2 text-center md:text-right flex flex-col items-center md:items-start">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 text-[#7C3AED] text-xs font-bold border border-[#7C3AED]/20">
                <Sparkles className="w-3.5 h-3.5" />
                <span>خبرنامه اختصاصی Promptify</span>
              </div>
              <h3 className="text-lg xs:text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                دریافت جدیدترین پرامپت‌ها و هوش مصنوعی
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-lg leading-relaxed">
                با عضویت در خبرنامه، هفتگی برترین پرامپت‌های ChatGPT، Midjourney و تکنیک‌های مهندسی پرامپت را دریافت کنید.
              </p>
            </div>

            <div className="md:col-span-5 w-full">
              <form onSubmit={(e) => e.preventDefault()} className="flex items-center bg-white dark:bg-[#08060F] p-1.5 rounded-2xl border border-slate-200 dark:border-[#7C3AED]/30 focus-within:border-[#7C3AED] transition-all shadow-sm">
                <input
                  type="email"
                  placeholder="ایمیل خود را وارد کنید..."
                  className="w-full bg-transparent outline-none px-3 text-xs sm:text-sm text-slate-800 dark:text-white placeholder-slate-400 text-center md:text-right"
                />
                <button
                  type="submit"
                  className="bg-[#7C3AED] hover:bg-[#6D28D9] text-white px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 shrink-0 transition-all active:scale-95 shadow-md shadow-[#7C3AED]/30"
                >
                  <span>عضویت</span>
                  <Send className="w-3.5 h-3.5 rotate-180" />
                </button>
              </form>
            </div>

          </div>
        </div>

        {/* ========================= شبکه‌بندی ستون‌های فوتر ========================= */}
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-5 gap-8 sm:gap-10 pb-12 border-b border-slate-200/80 dark:border-[#7C3AED]/15 text-center xs:text-right">
          
          {/* ستون اول: درباره برند */}
          <div className="space-y-4 xs:col-span-2 md:col-span-2 flex flex-col items-center xs:items-start">
            <div className="flex items-center gap-2">
              <span className="text-xl font-black text-slate-900 dark:text-white tracking-tight">
                Promptify
              </span>
              <Sparkles className="w-4 h-4 text-[#7C3AED] shrink-0" />
            </div>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium max-w-sm">
              بازارچه تخصصی خرید و فروش پرامپت‌های هوش مصنوعی. بهترین دستورات کاربردی برای ChatGPT، Midjourney، Claude و DeepSeek.
            </p>
            
            {/* تگ وضعیت آنلاین */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>اتصال به سرویس‌های AI: فعال</span>
            </div>
          </div>

          {/* ستون دوم: صفحات اصلی */}
          <div className="space-y-3 sm:space-y-4 flex flex-col items-center xs:items-start">
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-200 uppercase tracking-wider">
              صفحات اصلی
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-medium flex flex-col items-center xs:items-start">
              <li>
                <Link 
                  to="/" 
                  className="text-slate-500 dark:text-slate-400 hover:text-[#7C3AED] dark:hover:text-[#7C3AED] transition-colors inline-flex items-center gap-1 group"
                >
                  <span>صفحه اصلی</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-all text-[#7C3AED]" />
                </Link>
              </li>
              <li>
                <Link 
                  to="/explore" 
                  className="text-slate-500 dark:text-slate-400 hover:text-[#7C3AED] dark:hover:text-[#7C3AED] transition-colors inline-flex items-center gap-1 group"
                >
                  <span>کاوش پرامپت‌ها</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-all text-[#7C3AED]" />
                </Link>
              </li>
              <li>
                <Link 
                  to="/create" 
                  className="text-slate-500 dark:text-slate-400 hover:text-[#7C3AED] dark:hover:text-[#7C3AED] transition-colors inline-flex items-center gap-1 group"
                >
                  <span>ثبت پرامپت جدید</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-all text-[#7C3AED]" />
                </Link>
              </li>
            </ul>
          </div>

          {/* ستون سوم: دسته‌بندی‌ها */}
          <div className="space-y-3 sm:space-y-4 flex flex-col items-center xs:items-start">
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-200 uppercase tracking-wider">
              دسته‌بندی‌ها
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-medium flex flex-col items-center xs:items-start">
              {categories.map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/explore?category=${encodeURIComponent(cat)}`}
                    className="text-slate-500 dark:text-slate-400 hover:text-[#7C3AED] dark:hover:text-[#7C3AED] transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ستون چهارم: شبکه‌های اجتماعی */}
          <div className="space-y-3 sm:space-y-4 flex flex-col items-center xs:items-start">
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-200 uppercase tracking-wider">
              ارتباط با ما
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
              آخرین اخبار و کد تخفیف‌ها در شبکه‌های اجتماعی:
            </p>
            <div className="flex items-center justify-center xs:justify-start gap-2 pt-1">
              
              {/* آیکون GitHub */}
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-[#120E24] text-slate-600 dark:text-slate-300 hover:bg-[#7C3AED] hover:text-white dark:hover:bg-[#7C3AED] dark:hover:text-white transition-all flex items-center justify-center border border-slate-200/60 dark:border-[#7C3AED]/20 shadow-sm"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                </svg>
              </a>

              {/* آیکون تلگرام */}
              <a 
                href="https://telegram.org" 
                target="_blank" 
                rel="noreferrer"
                aria-label="Telegram"
                className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-[#120E24] text-slate-600 dark:text-slate-300 hover:bg-[#7C3AED] hover:text-white dark:hover:bg-[#7C3AED] dark:hover:text-white transition-all flex items-center justify-center border border-slate-200/60 dark:border-[#7C3AED]/20 shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
              </a>

              {/* آیکون X (Twitter) */}
              <a 
                href="https://x.com" 
                target="_blank" 
                rel="noreferrer"
                aria-label="X"
                className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-[#120E24] text-slate-600 dark:text-slate-300 hover:bg-[#7C3AED] hover:text-white dark:hover:bg-[#7C3AED] dark:hover:text-white transition-all flex items-center justify-center border border-slate-200/60 dark:border-[#7C3AED]/20 shadow-sm"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>

            </div>
          </div>

        </div>

        {/* ========================= بخش کپی‌رایت و اسکرول ========================= */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-right">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} <span className="text-[#7C3AED] font-bold">Promptify</span> — تمامی حقوق برای پلتفرم بازارچه پرامپت محفوظ است.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-[#7C3AED] dark:hover:text-[#7C3AED] transition-colors bg-slate-100 dark:bg-[#120E24] px-4 py-2 rounded-xl border border-slate-200/80 dark:border-[#7C3AED]/20 group shadow-sm"
          >
            <span>بازگشت به بالا</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}