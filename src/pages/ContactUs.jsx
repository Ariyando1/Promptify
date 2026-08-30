// src/pages/ContactUs.jsx
import React, { useState } from 'react';
import { Mail, Phone, HelpCircle, Send, Check, Loader2, AlertCircle } from 'lucide-react';

// لینک Web App گوگل اسکریپت
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwluh-ZqxGGTnhnuYeBr0YL3Xa2OI5P7LY8mJsQ3kmK8kIbAUQ40Ezw9L4L8KbDTI02ag/exec';

export default function ContactUs() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: null, message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, message: '' });

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      setStatus({
        type: 'success',
        message: 'پیام شما با موفقیت ثبت شد. به‌زودی با شما تماس می‌گیریم.',
      });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus({
        type: 'error',
        message: 'خطایی در ارسال پیام رخ داد. لطفاً مجدداً تلاش کنید.',
      });
    } finally {
      setLoading(false);
      setTimeout(() => setStatus({ type: null, message: '' }), 5000);
    }
  };

  const faqs = [
    { q: 'چگونه پس از خرید به پرامپت دسترسی داشته باشم؟', a: 'بلافاصله پس از پرداخت، متن پرامپت در پنل کاربری بخش «پرامپت‌های خریداری‌شده» نمایش داده می‌شود.' },
    { q: 'آیا امکان درخواست بازوجه وجود دارد؟', a: 'در صورت عدم کارکرد پرامپت و تایید تیم پشتیبانی، مبلغ به کیف پول شما بازگردانده می‌شود.' },
    { q: 'چگونه می‌توانم به عنوان فروشنده فعالیت کنم؟', a: 'از طریق منوی اصلی وارد پنل فروشنده شوید و اولین پرامپت خود را برای بررسی ثبت کنید.' },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFC] dark:bg-[#090710] text-[#0F172A] dark:text-slate-100 dir-rtl font-sans py-6 sm:py-8 md:py-10 lg:py-12 xl:py-16 px-3 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6 lg:space-y-8">

        {/* هدر */}
        <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-sm text-center space-y-1.5 sm:space-y-2 transition-all">
          <h1 className="text-base sm:text-xl md:text-2xl lg:text-3xl font-black text-[#0F172A] dark:text-white">ارتباط با تیم پرامپتیفای</h1>
          <p className="text-xs sm:text-sm lg:text-base text-[#64748B] dark:text-slate-400">سوال یا پیشنهادی دارید؟ تیم پشتیبانی ما همراه شماست.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8">

          {/* اطلاعات تماس */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-5 lg:p-6 shadow-sm space-y-4 text-xs sm:text-sm transition-all">

              {/* ایمیل پشتیبانی */}
              <div className="flex items-center gap-3">
                <div className="p-2.5 sm:p-3 bg-purple-50 dark:bg-purple-950/40 text-[#7C3AED] dark:text-purple-400 rounded-xl border border-purple-100 dark:border-purple-800/30 shrink-0">
                  <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[#64748B] dark:text-slate-400 text-[11px] sm:text-xs">ایمیل پشتیبانی</p>
                  <p className="font-bold text-[#0F172A] dark:text-slate-200 dir-ltr text-right truncate">promptify.admin@Gmail.com</p>
                </div>
              </div>

              {/* پشتیبانی تلگرام */}
              <div className="flex items-center gap-3 border-t border-slate-100 dark:border-purple-500/10 pt-3.5">
                <div className="p-2.5 sm:p-3 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 rounded-xl border border-blue-100 dark:border-blue-800/30 shrink-0 flex items-center justify-center">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-1.96 1.25-5.54 3.69-.52.36-1 .53-1.42.52-.47-.01-1.37-.26-2.03-.48-.82-.27-1.47-.42-1.42-.88.03-.24.37-.49 1.02-.75 3.99-1.74 6.66-2.89 8.01-3.45 3.82-1.59 4.61-1.87 5.13-1.88.11 0 .37.03.54.17.14.12.18.28.2.45-.01.06.01.24 0 .38z"/>
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[#64748B] dark:text-slate-400 text-[11px] sm:text-xs">پشتیبانی تلگرام</p>
                  <a 
                    href="https://t.me/Promptify_Admin" 
                    target="_blank" 
                    rel="noreferrer"
                    className="font-bold text-[#0F172A] dark:text-slate-200 hover:text-[#7C3AED] dark:hover:text-purple-400 transition-colors dir-ltr text-right truncate block"
                  >
                    @Promptify_Admin
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* فرم ارسال پیام */}
          <div className="lg:col-span-8 bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-sm space-y-4 transition-all">
            <h3 className="text-sm sm:text-base lg:text-lg font-bold text-[#0F172A] dark:text-white">ارسال پیام مستقیم</h3>

            {/* پیغام موفقیت */}
            {status.type === 'success' && (
              <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/30 text-emerald-600 dark:text-emerald-400 p-3 sm:p-4 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" />
                <span>{status.message}</span>
              </div>
            )}

            {/* پیغام خطا */}
            {status.type === 'error' && (
              <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/30 text-rose-600 dark:text-rose-400 p-3 sm:p-4 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{status.message}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-[#0F172A] dark:text-slate-300">نام کامل</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#FAFAFC] dark:bg-[#0E0A21] border border-slate-200 dark:border-purple-500/20 rounded-xl p-2.5 sm:p-3 text-[#0F172A] dark:text-slate-200 focus:outline-none focus:border-[#7C3AED] dark:focus:border-purple-500 transition-all placeholder:text-[#64748B]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-bold text-[#0F172A] dark:text-slate-300">ایمیل یا شماره همراه</label>
                  <input
                    type="text"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#FAFAFC] dark:bg-[#0E0A21] border border-slate-200 dark:border-purple-500/20 rounded-xl p-2.5 sm:p-3 text-[#0F172A] dark:text-slate-200 focus:outline-none focus:border-[#7C3AED] dark:focus:border-purple-500 transition-all dir-ltr text-right placeholder:text-[#64748B]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-[#0F172A] dark:text-slate-300">متن پیام</label>
                <textarea
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#FAFAFC] dark:bg-[#0E0A21] border border-slate-200 dark:border-purple-500/20 rounded-xl p-2.5 sm:p-3 text-[#0F172A] dark:text-slate-200 focus:outline-none focus:border-[#7C3AED] dark:focus:border-purple-500 transition-all placeholder:text-[#64748B]"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="bg-[#7C3AED] hover:bg-[#6D28D9] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm transition-all shadow-md shadow-purple-500/10 flex items-center justify-center gap-2 active:scale-95"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>در حال ارسال...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>ارسال پیام</span>
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

        {/* سوالات متداول */}
        <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-sm space-y-4 transition-all">
          <div className="flex items-center gap-2 text-[#0F172A] dark:text-white font-black text-sm sm:text-base lg:text-lg">
            <HelpCircle className="w-5 h-5 sm:w-6 sm:h-6 text-[#7C3AED]" />
            <h2>سوالات متداول</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 pt-1">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-[#FAFAFC] dark:bg-[#0E0A21] border border-slate-200/60 dark:border-purple-500/10 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl space-y-1.5 transition-all">
                <p className="font-bold text-xs sm:text-sm text-[#0F172A] dark:text-slate-200">{faq.q}</p>
                <p className="text-[#64748B] dark:text-slate-400 text-[11px] sm:text-xs leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}