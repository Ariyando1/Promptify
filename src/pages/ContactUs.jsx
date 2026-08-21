// src/pages/ContactUs.jsx
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, HelpCircle } from 'lucide-react';

export default function ContactUs() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', message: '' });
  };

  const faqs = [
    { q: 'چگونه پس از خرید به پرامپت دسترسی داشته باشم؟', a: 'بلافاصله پس از پرداخت، متن پرامپت در پنل کاربری بخش «پرامپت‌های خریداری‌شده» نمایش داده می‌شود.' },
    { q: 'آیا امکان درخواست بازوجه وجود دارد؟', a: 'در صورت عدم کارکرد پرامپت و تایید تیم پشتیبانی، مبلغ به کیف پول شما بازگردانده می‌شود.' },
    { q: 'چگونه می‌توانم به عنوان فروشنده فعالیت کنم؟', a: 'از طریق منوی اصلی وارد پنل فروشنده شوید و اولین پرامپت خود را برای بررسی ثبت کنید.' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dir-rtl font-sans py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* هدر */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm text-center space-y-2">
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">ارتباط با پشتیبانی پرامپتیفای</h1>
          <p className="text-xs sm:text-sm text-slate-500">سوال، پیشنهاد یا مشکلی دارید؟ تیم پشتیبانی ما همراه شماست.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* اطلاعات تماس */}
          <div className="space-y-4">
            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-4 text-xs sm:text-sm">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-slate-400 text-[11px]">ایمیل پشتیبانی</p>
                  <p className="font-semibold text-slate-800 dir-ltr text-right">support@promptify.ir</p>
                </div>
              </div>

              <div className="flex items-center gap-3 border-t border-slate-100 pt-3">
                <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-slate-400 text-[11px]">شماره تماس</p>
                  <p className="font-semibold text-slate-800 dir-ltr text-right">۰۲۱-۹۱۰۰OOOO</p>
                </div>
              </div>

              <div className="flex items-center gap-3 border-t border-slate-100 pt-3">
                <div className="p-2.5 bg-violet-50 text-violet-600 rounded-xl">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-slate-400 text-[11px]">پشتیبانی تلگرام</p>
                  <p className="font-semibold text-slate-800 dir-ltr text-right">@Promptify_Support</p>
                </div>
              </div>
            </div>
          </div>

          {/* فرم ارسال پیام */}
          <div className="lg:col-span-2 bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900">ارسال پیام مستقیم</h3>
            
            {submitted && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-3 rounded-xl text-xs font-medium">
                پیام شما با موفقیت ثبت شد. به‌زودی با شما تماس می‌گیریم.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">نام کامل</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">ایمیل یا شماره همراه</label>
                  <input
                    type="text"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none dir-ltr text-right"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700">متن پیام</label>
                <textarea
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-indigo-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl text-xs sm:text-sm transition-all shadow-sm flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>ارسال پیام</span>
              </button>
            </form>
          </div>

        </div>

        {/* سوالات متداول */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-base">
            <HelpCircle className="w-5 h-5 text-indigo-600" />
            <h2>سوالات متداول</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm pt-2">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-100 p-4 rounded-xl space-y-2">
                <p className="font-bold text-slate-800">{faq.q}</p>
                <p className="text-slate-500 leading-relaxed text-xs">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}