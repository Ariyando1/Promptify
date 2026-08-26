// src/pages/Home.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search, Sparkles, MessageSquare, Image as ImageIcon, Code, Zap,
  Eye, TrendingUp, X, CheckCircle2, BarChart3, ChevronLeft
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import PromptCard from '../components/PromptCard';

export default function Home() {
  const navigate = useNavigate();
  const { requireAuth } = useAuth();
  const [activeTab, setActiveTab] = useState('all');
  const [selectedPreview, setSelectedPreview] = useState(null);

  const categories = [
    { id: 'writing', name: 'نوشتن و محتوا', desc: 'مقالات، بلاگ و متن', icon: MessageSquare, href: '/search?category=writing' },
    { id: 'coding', name: 'کدنویسی و توسعه', desc: 'تولید کد، دیباگ و معماری', icon: Code, href: '/search?category=coding' },
    { id: 'marketing', name: 'بازاریابی و فروش', desc: 'کمپین، ایده و استراتژی', icon: Zap, href: '/search?category=marketing' },
    { id: 'image', name: 'طراحی و تصویر', desc: 'Midjourney و گرافیک', icon: ImageIcon, href: '/search?category=image' },
    { id: 'data', name: 'تحلیل داده', desc: 'گزارش‌گیری و فرمول‌نویسی', icon: BarChart3, href: '/search?category=data' },
  ];

  const featuredPrompts = [
    {
      id: '1',
      title: 'پرامپت خلق پرتره‌های سینمایی و رئالیستیک در استودیو',
      category: 'Midjourney',
      type: 'image',
      price: 120000,
      rating: 4.9,
      salesCount: 142,
      sellerName: 'آریا دیزاین',
      sampleOutput: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&q=80',
      description: 'تولید تصاویر پرتره فوق‌العاده با جزئیات نورپردازی استودیویی و کیفیت 8K',
      outputPreview: {
        type: 'image',
        content: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1000&q=80',
      }
    },
    {
      id: '2',
      title: 'پرامپت تولید مقاله کامل سئو شده با لحن تخصصی برند',
      category: 'ChatGPT',
      type: 'text',
      price: 95000,
      rating: 4.8,
      salesCount: 89,
      sellerName: 'سئو پرو',
      sampleOutput: null,
      description: 'ساختاربندی هوشمند متون وبلاگ، رعایت اصول سئو و کیوورد استافینگ استاندارد',
      outputPreview: {
        type: 'text',
        content: `عنوان: بررسی جامع آینده هوش مصنوعی در بازار کار\n\nمقدمه:\nتوسعه روزافزون مدل‌های زبانی مانند GPT-4 تحول عظیمی در کسب‌وکارها ایجاد کرده است...`,
      }
    },
    {
      id: '3',
      title: 'پکیج پرامپت‌های توسعه کامپوننت React و Tailwind CSS',
      category: 'Claude 3.5',
      type: 'code',
      price: 180000,
      rating: 5.0,
      salesCount: 210,
      sellerName: 'کد مستر',
      sampleOutput: null,
      description: 'خلق کامپوننت‌های مدرن، کاملاً Responsive و کلین‌کد برای سیستم‌های دیزاین',
      outputPreview: {
        type: 'code',
        content: `export function Button({ children }) {\n  return (\n    <button className="bg-[#7C3AED] text-white font-bold py-2 px-4 rounded-xl">\n      {children}\n    </button>\n  );\n}`,
      }
    },
  ];

  const filteredPrompts = featuredPrompts.filter((prompt) => {
    if (activeTab === 'all') return true;
    return prompt.type === activeTab;
  });

  const handlePromptClick = (id) => {
    requireAuth(`/prompt/${id}`, () => {
      navigate(`/prompt/${id}`);
    });
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#FAFAFC] dark:bg-[#090710] text-[#0F172A] dark:text-slate-100 font-sans pb-16 transition-colors duration-300 overflow-x-hidden">

      {/* Hero Section */}
      <section className="pt-6 xs:pt-8 sm:pt-12 md:pt-16 pb-10 sm:pb-16 lg:pb-20 px-3 xs:px-4 sm:px-6 lg:px-8 xl:px-12 relative overflow-hidden">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-60 xs:w-72 sm:w-[500px] md:w-[600px] h-60 xs:h-72 sm:h-[500px] md:h-[600px] bg-purple-500/10 dark:bg-purple-600/15 rounded-full blur-3xl pointer-events-none -z-0"></div>

        <div className="max-w-xl md:max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto text-center space-y-4 xs:space-y-5 sm:space-y-6 relative z-10">
          <div className="inline-flex items-center gap-1.5 xs:gap-2 bg-purple-100 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-500/30 px-3 xs:px-4 py-1.5 rounded-full text-[10px] xs:text-xs text-[#7C3AED] dark:text-purple-300 font-bold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 xs:w-4 xs:h-4 text-[#7C3AED]" />
            <span>بازارچه اختصاصی پرامپت‌های هوش مصنوعی</span>
          </div>

          <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl 2xl:text-7xl font-black leading-snug xs:leading-tight tracking-tight text-[#0F172A] dark:text-white">
            پرامپت حرفه‌ای برای هر ایده‌ای <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-500 dark:from-purple-400 dark:to-indigo-300">
              همین‌جا آماده است
            </span>
          </h1>

          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm md:text-base lg:text-lg max-w-xs xs:max-w-md sm:max-w-xl md:max-w-2xl mx-auto leading-relaxed font-medium">
            مجموعه کامل پرامپت‌های تست‌شده برای ChatGPT ،Claude ،Midjourney و سایر ابزارها. سریع‌تر و دقیق‌تر تولید محتوا کنید.
          </p>

          {/* باکس جستجو */}
          <div className="max-w-md xs:max-w-lg sm:max-w-xl md:max-w-2xl mx-auto pt-2 xs:pt-3">
            <div
              onClick={() => navigate('/search')}
              className="bg-white dark:bg-[#130E2A] border border-slate-200/90 dark:border-purple-500/30 rounded-2xl p-1.5 xs:p-2 sm:p-2.5 flex items-center justify-between cursor-pointer shadow-xl shadow-purple-900/5 hover:border-[#7C3AED] dark:hover:border-purple-500 transition-all group"
            >
              <div className="flex items-center gap-2 sm:gap-3 w-full px-2">
                <Search className="w-4 h-4 xs:w-5 xs:h-5 text-slate-400 group-hover:text-[#7C3AED] transition-colors shrink-0" />
                <span className="text-slate-400 text-[11px] xs:text-xs sm:text-sm truncate font-medium">چه چیزی می‌خواهی با AI بسازی؟</span>
              </div>
              <button className="bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs sm:text-sm font-bold px-3.5 xs:px-5 sm:px-7 py-2 xs:py-2.5 sm:py-3 rounded-xl shrink-0 transition-colors shadow-md shadow-purple-500/20">
                جستجو
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* دسته‌بندی‌های ۶ حالته */}
      <section className="max-w-full sm:max-w-2xl md:max-w-4xl lg:max-w-6xl xl:max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 xl:px-12 mt-2 relative z-10">
        <div className="flex items-center justify-between mb-3 xs:mb-4">
          <h2 className="text-xs xs:text-sm sm:text-base font-extrabold text-slate-800 dark:text-slate-200">
            دسته‌بندی‌های موضوعی
          </h2>
          <Link to="/search" className="text-[11px] xs:text-xs text-[#7C3AED] dark:text-purple-400 hover:underline font-bold flex items-center gap-0.5">
            مشاهده همه
            <ChevronLeft className="w-3.5 h-3.5 xs:w-4 xs:h-4" />
          </Link>
        </div>

        {/* Responsive Grid: 1 col (small mobile) -> 2 cols (mobile) -> 3 cols (tablet) -> 5 cols (laptop/desktop) */}
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 xs:gap-3 sm:gap-4">
          {categories.map((cat) => {
            const IconComponent = cat.icon;
            return (
              <Link
                key={cat.id}
                to={cat.href}
                className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 p-3 xs:p-3.5 sm:p-4 rounded-2xl shadow-sm hover:shadow-md hover:border-[#7C3AED] dark:hover:border-purple-500 transition-all flex items-center gap-3 group"
              >
                <div className="p-2 xs:p-2.5 bg-purple-50 dark:bg-purple-950/50 text-[#7C3AED] dark:text-purple-400 rounded-xl group-hover:scale-105 transition-transform shrink-0">
                  <IconComponent className="w-4 h-4 xs:w-5 xs:h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 truncate">
                    {cat.name}
                  </h3>
                  <p className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5 font-medium">
                    {cat.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* لیست پرامپت‌ها */}
      <section className="max-w-full sm:max-w-2xl md:max-w-4xl lg:max-w-6xl xl:max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 xl:px-12 mt-10 xs:mt-12 sm:mt-16 space-y-5 xs:space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 border-b border-slate-200 dark:border-purple-500/20 pb-4">
          <div>
            <h2 className="text-sm xs:text-base sm:text-lg md:text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#7C3AED]" />
              پرامپت‌های محبوب و منتخب
            </h2>
            <p className="text-[11px] xs:text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">امکان مشاهده پیش‌نمایش خروجی واقعی قبل از خرید</p>
          </div>

          {/* تب‌های فیلتر */}
          <div className="flex items-center gap-1 bg-slate-200/60 dark:bg-[#130E2A] p-1 rounded-xl self-start sm:self-auto text-[11px] xs:text-xs font-medium border border-slate-200/60 dark:border-purple-500/20 overflow-x-auto max-w-full">
            {[
              { id: 'all', label: 'همه' },
              { id: 'text', label: 'متنی' },
              { id: 'image', label: 'تصویری' },
              { id: 'code', label: 'کدنویسی' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 xs:px-3.5 py-1.5 rounded-lg transition-all shrink-0 ${
                  activeTab === tab.id
                    ? 'bg-white dark:bg-[#7C3AED] text-[#7C3AED] dark:text-white shadow-sm font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* شبکه کارت‌ها: 1 col (mobile) -> 2 cols (tablet) -> 3 cols (desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 xs:gap-5 sm:gap-6">
          {filteredPrompts.map((prompt) => (
            <div key={prompt.id} className="relative group">
              <PromptCard prompt={prompt} />
              <button
                onClick={() => setSelectedPreview(prompt)}
                className="absolute top-3 left-3 bg-slate-900/80 hover:bg-[#7C3AED] text-white text-[10px] xs:text-xs font-bold px-2.5 xs:px-3 py-1 xs:py-1.5 rounded-lg backdrop-blur-md transition-all flex items-center gap-1 xs:gap-1.5 shadow-md z-10 border border-white/10"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>دمو</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* بنر فروشندگان */}
      <section className="max-w-full sm:max-w-2xl md:max-w-4xl lg:max-w-6xl xl:max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 xl:px-12 mt-10 xs:mt-12 sm:mt-16">
        <div className="bg-gradient-to-r from-purple-100 to-indigo-50 dark:from-[#130E2A] dark:to-[#1A123D] rounded-2xl sm:rounded-3xl p-5 xs:p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 border border-purple-200 dark:border-purple-500/30 text-center sm:text-right">
          <div className="space-y-1">
            <h3 className="text-sm xs:text-base sm:text-lg md:text-xl font-extrabold text-slate-900 dark:text-white">کسب درآمد از مهارت پرامپت‌نویسی</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium">پرامپت‌های کاربردی خود را قرار دهید و مستقیم درآمدزایی کنید.</p>
          </div>
          <Link
            to="/seller"
            className="w-full sm:w-auto bg-[#7C3AED] hover:bg-[#6D28D9] active:scale-95 text-white font-bold px-6 xs:px-7 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm transition-all shrink-0 shadow-lg shadow-purple-500/25 text-center"
          >
            شروع فروشندگی
          </Link>
        </div>
      </section>

      {/* مودال پیش‌نمایش */}
      {selectedPreview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 xs:p-4 bg-slate-950/60 backdrop-blur-sm transition-opacity">
          <div className="bg-white dark:bg-[#130E2A] border border-slate-200 dark:border-purple-500/30 rounded-2xl sm:rounded-3xl max-w-sm xs:max-w-md sm:max-w-lg w-full p-4 xs:p-5 sm:p-6 shadow-2xl relative space-y-3 xs:space-y-4 max-h-[85vh] xs:max-h-[90vh] overflow-y-auto">

            <div className="flex items-center justify-between border-b border-slate-100 dark:border-purple-500/20 pb-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500" />
                <h3 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100">
                  پیش‌نمایش خروجی واقعی AI
                </h3>
              </div>
              <button
                onClick={() => setSelectedPreview(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <span className="text-[10px] font-bold text-[#7C3AED] dark:text-purple-300 bg-purple-100 dark:bg-purple-950/60 px-2.5 py-1 rounded-md">
                {selectedPreview.category}
              </span>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 mt-2">
                {selectedPreview.title}
              </h4>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">خروجی نمونه:</span>

              {selectedPreview.outputPreview.type === 'image' ? (
                <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-purple-500/20 max-h-52 xs:max-h-64 sm:max-h-72 bg-slate-900">
                  <img src={selectedPreview.outputPreview.content} alt="دمو" className="w-full h-full object-cover" />
                </div>
              ) : selectedPreview.outputPreview.type === 'code' ? (
                <pre dir="ltr" className="bg-[#090710] text-purple-300 p-3 xs:p-4 rounded-xl text-[11px] xs:text-xs font-mono overflow-x-auto border border-purple-500/20 leading-relaxed">
                  <code>{selectedPreview.outputPreview.content}</code>
                </pre>
              ) : (
                <div className="bg-slate-50 dark:bg-[#090710] p-3 xs:p-4 rounded-xl border border-slate-200 dark:border-purple-500/20 text-xs text-slate-700 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                  {selectedPreview.outputPreview.content}
                </div>
              )}
            </div>

            <div className="pt-3 flex items-center justify-end gap-2 xs:gap-3 border-t border-slate-100 dark:border-purple-500/20">
              <button
                onClick={() => setSelectedPreview(null)}
                className="px-3 xs:px-4 py-2 text-xs text-slate-500 hover:text-slate-700 dark:text-slate-400 font-medium"
              >
                انصراف
              </button>
              <button
                onClick={() => {
                  const id = selectedPreview.id;
                  setSelectedPreview(null);
                  handlePromptClick(id);
                }}
                className="bg-[#7C3AED] hover:bg-[#6D28D9] active:scale-95 text-white text-xs font-bold px-4 xs:px-5 py-2 xs:py-2.5 rounded-xl transition-all shadow-md shadow-purple-500/20"
              >
                خرید پرامپت ({selectedPreview.price.toLocaleString('fa-IR')} تومان)
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}