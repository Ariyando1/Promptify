// src/pages/Home.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search, Sparkles, MessageSquare, Image, Code, Zap,
  Eye, TrendingUp, X, CheckCircle2, BarChart3
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import PromptCard from '../components/PromptCard';

export default function Home() {
  const navigate = useNavigate();
  const { requireAuth } = useAuth();
  const [activeTab, setActiveTab] = useState('all');
  const [selectedPreview, setSelectedPreview] = useState(null);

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
    <div className="min-h-screen bg-[#FAFAFC] dark:bg-[#090710] text-[#0F172A] dark:text-slate-100 dir-rtl font-sans pb-16 transition-colors duration-300 overflow-x-hidden">

      {/* Hero Section */}
      <section className="bg-[#FAFAFC] dark:bg-[#090710] pt-6 sm:pt-12 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute top-10 right-1/2 translate-x-1/2 w-72 sm:w-[500px] h-72 sm:h-[500px] bg-[#7C3AED]/10 dark:bg-purple-600/15 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-4xl mx-auto text-center space-y-4 sm:space-y-6 relative z-10">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-[#F3E8FF] dark:bg-purple-950/50 border border-[#E9D5FF] dark:border-purple-500/30 px-3 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs text-[#7C3AED] dark:text-purple-300 font-bold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7C3AED]" />
            <span>بازارچه پرامپت‌های هوش مصنوعی</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black leading-snug sm:leading-tight text-[#0F172A] dark:text-white tracking-tight">
            پرامپت مناسب <br className="block sm:hidden" /> برای هر کاری <br />
            <span className="text-[#7C3AED] dark:text-purple-400">همین‌جا پیدا کن</span>
          </h1>

          <p className="text-[#64748B] dark:text-slate-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed font-medium">
            هزاران پرامپت حرفه‌ای برای ChatGPT ،Claude ،Midjourney و ابزارهای هوش مصنوعی را پیدا کن و سریع‌تر به نتیجه برس.
          </p>

          {/* باکس جستجو */}
          <div className="max-w-2xl mx-auto pt-2">
            <div
              onClick={() => navigate('/search')}
              className="bg-white dark:bg-[#130E2A] border border-slate-200/90 dark:border-purple-500/30 rounded-2xl p-1.5 sm:p-2 sm:pl-3 flex items-center justify-between cursor-pointer shadow-lg shadow-purple-900/5 hover:border-[#7C3AED] dark:hover:border-purple-500 transition-all group"
            >
              <div className="flex items-center gap-2 sm:gap-3 w-full px-2">
                <Search className="w-4 h-4 sm:w-5 sm:h-5 text-[#64748B] group-hover:text-[#7C3AED] transition-colors shrink-0" />
                <span className="text-[#64748B] text-xs sm:text-sm truncate font-medium">چه چیزی می‌خواهی با AI بسازی؟</span>
              </div>
              <span className="bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs sm:text-sm font-bold px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl shrink-0 transition-colors shadow-sm">
                جستجو
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* دسته‌بندی‌های سریع */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-2 sm:mt-4 relative z-20">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">

          <Link to="/search?category=writing" className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 p-3 sm:p-4 rounded-2xl shadow-sm hover:border-[#7C3AED] dark:hover:border-purple-500 transition-all flex items-center gap-3">
            <div className="p-2.5 bg-[#F3E8FF] dark:bg-purple-950/50 text-[#7C3AED] dark:text-purple-400 rounded-xl shrink-0">
              <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-slate-100 truncate">نوشتن</h3>
              <span className="text-[10px] text-[#64748B] dark:text-slate-400 block truncate font-medium">مقالات، بلاگ، متن</span>
            </div>
          </Link>

          <Link to="/search?category=coding" className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 p-3 sm:p-4 rounded-2xl shadow-sm hover:border-[#7C3AED] dark:hover:border-purple-500 transition-all flex items-center gap-3">
            <div className="p-2.5 bg-[#F3E8FF] dark:bg-purple-950/50 text-[#7C3AED] dark:text-purple-400 rounded-xl shrink-0">
              <Code className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-slate-100 truncate">کدنویسی</h3>
              <span className="text-[10px] text-[#64748B] dark:text-slate-400 block truncate font-medium">کد، دیباگ، توضیحات</span>
            </div>
          </Link>

          <Link to="/search?category=marketing" className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 p-3 sm:p-4 rounded-2xl shadow-sm hover:border-[#7C3AED] dark:hover:border-purple-500 transition-all flex items-center gap-3">
            <div className="p-2.5 bg-[#F3E8FF] dark:bg-purple-950/50 text-[#7C3AED] dark:text-purple-400 rounded-xl shrink-0">
              <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-slate-100 truncate">بازاریابی</h3>
              <span className="text-[10px] text-[#64748B] dark:text-slate-400 block truncate font-medium">ایده‌پردازی، کمپین</span>
            </div>
          </Link>

          <Link to="/search?category=image" className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 p-3 sm:p-4 rounded-2xl shadow-sm hover:border-[#7C3AED] dark:hover:border-purple-500 transition-all flex items-center gap-3">
            <div className="p-2.5 bg-[#F3E8FF] dark:bg-purple-950/50 text-[#7C3AED] dark:text-purple-400 rounded-xl shrink-0">
              <Image className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-slate-100 truncate">طراحی تصویر</h3>
              <span className="text-[10px] text-[#64748B] dark:text-slate-400 block truncate font-medium">Midjourney، تصاویر</span>
            </div>
          </Link>

          <Link to="/search?category=data" className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 p-3 sm:p-4 rounded-2xl shadow-sm hover:border-[#7C3AED] dark:hover:border-purple-500 transition-all flex items-center gap-3 col-span-2 sm:col-span-1">
            <div className="p-2.5 bg-[#F3E8FF] dark:bg-purple-950/50 text-[#7C3AED] dark:text-purple-400 rounded-xl shrink-0">
              <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-slate-100 truncate">تحلیل داده</h3>
              <span className="text-[10px] text-[#64748B] dark:text-slate-400 block truncate font-medium">تحلیل، گزارش</span>
            </div>
          </Link>

        </div>
      </section>

      {/* لیست پرامپت‌ها */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-14 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-purple-500/20 pb-4">
          <div>
            <h2 className="text-base sm:text-xl font-bold text-[#0F172A] dark:text-slate-100 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#7C3AED]" />
              پرامپت‌های محبوب و منتخب
            </h2>
            <p className="text-[11px] sm:text-xs text-[#64748B] dark:text-slate-400 mt-0.5 font-medium">امکان مشاهده پیش‌نمایش خروجی قبل از خرید</p>
          </div>

          <div className="flex items-center gap-1 bg-slate-100 dark:bg-[#130E2A] p-1 rounded-xl self-start sm:self-auto text-[11px] sm:text-xs font-medium border border-slate-200/60 dark:border-purple-500/20">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 rounded-lg transition-all ${activeTab === 'all' ? 'bg-white dark:bg-[#7C3AED] text-[#7C3AED] dark:text-white shadow-sm font-bold' : 'text-[#64748B] dark:text-slate-400'}`}
            >
              همه
            </button>
            <button
              onClick={() => setActiveTab('text')}
              className={`px-3 py-1.5 rounded-lg transition-all ${activeTab === 'text' ? 'bg-white dark:bg-[#7C3AED] text-[#7C3AED] dark:text-white shadow-sm font-bold' : 'text-[#64748B] dark:text-slate-400'}`}
            >
              متنی
            </button>
            <button
              onClick={() => setActiveTab('image')}
              className={`px-3 py-1.5 rounded-lg transition-all ${activeTab === 'image' ? 'bg-white dark:bg-[#7C3AED] text-[#7C3AED] dark:text-white shadow-sm font-bold' : 'text-[#64748B] dark:text-slate-400'}`}
            >
              تصویری
            </button>
          </div>
        </div>

        {/* شبکه‌بندی کارت‌ها */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredPrompts.map((prompt) => (
            <div key={prompt.id} className="relative group">
              <PromptCard prompt={prompt} />
              
              <button
                onClick={() => setSelectedPreview(prompt)}
                className="absolute top-3 left-3 bg-[#090710]/70 dark:bg-[#090710]/80 hover:bg-[#7C3AED] dark:hover:bg-[#7C3AED] text-white text-[10px] sm:text-[11px] font-bold px-2.5 py-1 rounded-lg backdrop-blur-md transition-all flex items-center gap-1 shadow-md z-10 border border-white/10"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>دمو</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* بنر فروشندگان */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-14">
        <div className="bg-[#F3E8FF] dark:bg-[#130E2A] text-[#0F172A] dark:text-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 border border-[#E9D5FF] dark:border-purple-500/30 text-center sm:text-right">
          <div className="space-y-1">
            <h3 className="text-base sm:text-lg font-extrabold text-[#0F172A] dark:text-white">کسب درآمد از دانش پرامپت‌نویسی</h3>
            <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 font-medium">پرامپت‌های حرفه‌ای خود را ثبت کرده و بدون واسطه بفروشید.</p>
          </div>
          <Link
            to="/seller"
            className="w-full sm:w-auto bg-[#7C3AED] hover:bg-[#6D28D9] active:scale-95 text-white font-bold px-6 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm transition-all shrink-0 shadow-md shadow-purple-500/20 text-center"
          >
            شروع فروشندگی
          </Link>
        </div>
      </section>

      {/* مودال پیش‌نمایش */}
      {selectedPreview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm transition-opacity">
          <div className="bg-white dark:bg-[#130E2A] border border-slate-200 dark:border-purple-500/30 rounded-2xl sm:rounded-3xl max-w-xl w-full p-4 sm:p-6 shadow-2xl relative space-y-4 max-h-[85vh] overflow-y-auto">

            <div className="flex items-center justify-between border-b border-slate-100 dark:border-purple-500/20 pb-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500" />
                <h3 className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-slate-100">
                  پیش‌نمایش خروجی واقعی AI
                </h3>
              </div>
              <button
                onClick={() => setSelectedPreview(null)}
                className="p-1 rounded-full text-[#64748B] hover:text-[#0F172A] dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <span className="text-[10px] font-bold text-[#7C3AED] dark:text-purple-300 bg-[#F3E8FF] dark:bg-purple-950/60 px-2 py-0.5 rounded-md">
                {selectedPreview.category}
              </span>
              <h4 className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-slate-200 mt-1.5">
                {selectedPreview.title}
              </h4>
            </div>

            <div className="space-y-1.5">
              <span className="text-[11px] font-semibold text-[#64748B] dark:text-slate-400">خروجی نمونه:</span>

              {selectedPreview.outputPreview.type === 'image' ? (
                <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-purple-500/20 max-h-60 sm:max-h-80 bg-slate-900">
                  <img src={selectedPreview.outputPreview.content} alt="دمو" className="w-full h-full object-cover" />
                </div>
              ) : selectedPreview.outputPreview.type === 'code' ? (
                <pre dir="ltr" className="bg-[#090710] text-purple-300 p-3 rounded-xl text-[11px] font-mono overflow-x-auto border border-purple-500/20">
                  <code>{selectedPreview.outputPreview.content}</code>
                </pre>
              ) : (
                <div className="bg-[#FAFAFC] dark:bg-[#090710] p-3 rounded-xl border border-slate-200/80 dark:border-purple-500/20 text-xs text-slate-700 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                  {selectedPreview.outputPreview.content}
                </div>
              )}
            </div>

            <div className="pt-2 flex items-center justify-end gap-2 sm:gap-3 border-t border-slate-100 dark:border-purple-500/20">
              <button
                onClick={() => setSelectedPreview(null)}
                className="px-3 py-2 text-xs text-[#64748B] font-medium"
              >
                انصراف
              </button>
              <button
                onClick={() => {
                  const id = selectedPreview.id;
                  setSelectedPreview(null);
                  handlePromptClick(id);
                }}
                className="bg-[#7C3AED] hover:bg-[#6D28D9] active:scale-95 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-md shadow-purple-500/20"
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