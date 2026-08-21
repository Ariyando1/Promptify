// src/pages/Home.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Sparkles, MessageSquare, Image, Code, Zap, ShieldCheck, ArrowLeft, Star } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const navigate = useNavigate();
  const { requireAuth } = useAuth();

  const featuredPrompts = [
    { id: '1', title: 'پرامپت تولید مقاله سئو شده با رعایت اصول لحن برند', category: 'ChatGPT', price: 150000, rating: 4.9 },
    { id: '2', title: 'پرامپت خلق پرتره‌های رئالیستیک و سینمایی', category: 'Midjourney', price: 85000, rating: 4.8 },
    { id: '3', title: 'پرامپت کدنویسی کامپوننت‌های React و Tailwind', category: 'Claude', price: 200000, rating: 5.0 },
  ];

  const handlePromptClick = (id) => {
    requireAuth(`/prompt/${id}`, () => {
      navigate(`/prompt/${id}`);
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dir-rtl font-sans pb-12">
      
      {/* Hero Section با رنگ Deep Indigo و Electric Violet */}
      <section className="bg-brand-deep text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Glow Effect */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-violet/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-5xl mx-auto text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 bg-brand-dark border border-brand-violet/30 px-4 py-1.5 rounded-full text-xs text-brand-violet font-semibold">
            <Sparkles className="w-4 h-4 text-brand-violet" />
            <span>مارکت‌پلیس هوشمند پرامپت‌های AI</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight">
            کشف، خرید و فروش بهترین <span className="text-brand-violet">پرامپت‌های هوش مصنوعی</span>
          </h1>

          <p className="text-slate-300 text-xs sm:text-base max-w-2xl mx-auto leading-relaxed">
            با پرامپت‌های مهندسی‌شده و تست‌ شده، سرعت تولید محتوا، کدنویسی و خلق تصاویر خود را ۱۰ برابر کنید.
          </p>

          {/* نوار جستجوی هیرو */}
          <div className="max-w-2xl mx-auto pt-4">
            <div 
              onClick={() => navigate('/search')}
              className="bg-brand-dark/90 border border-brand-violet/30 rounded-2xl p-3 flex items-center gap-3 cursor-pointer hover:border-brand-violet transition-all shadow-lg"
            >
              <Search className="w-5 h-5 text-brand-violet" />
              <span className="text-slate-400 text-xs sm:text-sm">جستجوی پرامپت (مثلا: تولید محتوا، Midjourney...)</span>
            </div>
          </div>
        </div>
      </section>

      {/* بخش دسته‌بندی‌ها */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <Link to="/search?category=chatgpt" className="bg-white border border-slate-200/80 p-4 rounded-2xl shadow-sm hover:border-brand-violet transition-all flex items-center gap-3 group">
            <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl group-hover:scale-105 transition-transform">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-slate-800">ChatGPT</h3>
              <span className="text-[10px] text-slate-400">متنی و سئو</span>
            </div>
          </Link>

          <Link to="/search?category=midjourney" className="bg-white border border-slate-200/80 p-4 rounded-2xl shadow-sm hover:border-brand-violet transition-all flex items-center gap-3 group">
            <div className="p-2.5 bg-purple-50 text-brand-violet rounded-xl group-hover:scale-105 transition-transform">
              <Image className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-slate-800">Midjourney</h3>
              <span className="text-[10px] text-slate-400">تصویر و art</span>
            </div>
          </Link>

          <Link to="/search?category=claude" className="bg-white border border-slate-200/80 p-4 rounded-2xl shadow-sm hover:border-brand-violet transition-all flex items-center gap-3 group">
            <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl group-hover:scale-105 transition-transform">
              <Code className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-slate-800">Claude</h3>
              <span className="text-[10px] text-slate-400">کد و تحلیل</span>
            </div>
          </Link>

          <Link to="/search?category=dalle" className="bg-white border border-slate-200/80 p-4 rounded-2xl shadow-sm hover:border-brand-violet transition-all flex items-center gap-3 group">
            <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl group-hover:scale-105 transition-transform">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-slate-800">DALL-E</h3>
              <span className="text-[10px] text-slate-400">طراحی پوستر</span>
            </div>
          </Link>
        </div>
      </section>

      {/* پرامپت‌های منتخب */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">پرامپت‌های برتر و محبوب</h2>
            <p className="text-xs text-slate-500 mt-0.5">تست شده با بالاترین امتیاز کاربران</p>
          </div>
          <Link to="/search" className="text-xs font-semibold text-brand-violet hover:underline flex items-center gap-1">
            <span>مشاهده همه</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredPrompts.map((prompt) => (
            <div 
              key={prompt.id}
              onClick={() => handlePromptClick(prompt.id)}
              className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-brand-violet/50 transition-all cursor-pointer flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="bg-brand-light text-brand-violet font-semibold text-[10px] px-2.5 py-1 rounded-md">
                    {prompt.category}
                  </span>
                  <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-500" />
                    <span>{prompt.rating}</span>
                  </div>
                </div>
                <h3 className="text-sm font-bold text-slate-800 leading-snug line-clamp-2">
                  {prompt.title}
                </h3>
              </div>

              <div className="border-t border-slate-100 pt-3 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">{prompt.price.toLocaleString('fa-IR')} تومان</span>
                <button className="bg-brand-violet hover:bg-brand-violet-hover text-white text-xs font-semibold px-3 py-1.5 rounded-xl transition-all">
                  مشاهده و خرید
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* بنر دعوت به فروشندگی */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="bg-brand-deep text-white rounded-3xl p-8 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="space-y-2 text-center sm:text-right relative z-10">
            <h3 className="text-lg sm:text-xl font-bold">می‌خواهید از پرامپت‌های خود کسب درآمد کنید؟</h3>
            <p className="text-xs sm:text-sm text-slate-300">پرامپت‌های خود را در پرامپتیفای ثبت کنید و به هزاران کاربر بفروشید.</p>
          </div>
          <Link
            to="/seller"
            className="bg-brand-violet hover:bg-brand-violet-hover text-white font-semibold px-6 py-3 rounded-xl text-xs sm:text-sm transition-all shrink-0 relative z-10"
          >
            ورود به پنل فروشندگان
          </Link>
        </div>
      </section>

    </div>
  );
}