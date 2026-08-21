import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search, Sparkles, MessageSquare, Image, Code, Zap,
  ArrowLeft, Star, Sun, Moon, ShoppingBag, Eye, TrendingUp, X, CheckCircle2
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const navigate = useNavigate();
  const { requireAuth } = useAuth();
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');
  const [activeTab, setActiveTab] = useState('all');
  const [selectedPreview, setSelectedPreview] = useState(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const featuredPrompts = [
    {
      id: '1',
      title: 'پرامپت خلق پرتره‌های سینمایی و رئالیستیک در استودیو',
      category: 'Midjourney',
      type: 'image',
      price: 120000,
      rating: 4.9,
      sales: 142,
      author: 'آریا دیزاین',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&q=80',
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
      sales: 89,
      author: 'سئو پرو',
      image: null,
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
      sales: 210,
      author: 'کد مستر',
      image: null,
      outputPreview: {
        type: 'code',
        content: `export function Button({ children }) {\n  return (\n    <button className="bg-purple-600 text-white font-bold py-2 px-4 rounded-xl">\n      {children}\n    </button>\n  );\n}`,
      }
    },
  ];

  const handlePromptClick = (id) => {
    requireAuth(`/prompt/${id}`, () => {
      navigate(`/prompt/${id}`);
    });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#090710] text-slate-800 dark:text-slate-100 dir-rtl font-sans pb-16 transition-colors duration-300 overflow-x-hidden">

      {/* دکمه تغییر تم */}
      <div className="fixed top-3 left-3 sm:top-4 sm:left-4 z-50">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 sm:p-2.5 rounded-full bg-white dark:bg-[#18132a] text-slate-700 dark:text-purple-300 shadow-lg border border-slate-200 dark:border-purple-800/40 hover:scale-105 transition-all"
        >
          {darkMode ? <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-brand-violet" />}
        </button>
      </div>

      {/* Hero Section */}
      <section className="bg-brand-deep dark:bg-[#0d0a1a] text-white pt-12 sm:pt-16 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden border-b border-slate-800 dark:border-purple-900/20">
        <div className="absolute top-0 right-1/3 w-64 sm:w-96 h-64 sm:h-96 bg-brand-violet/25 dark:bg-purple-600/15 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-4xl mx-auto text-center space-y-4 sm:space-y-6 relative z-10">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-white/10 dark:bg-purple-950/50 border border-white/20 dark:border-purple-500/30 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs text-purple-200 font-medium backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-violet" />
            <span>بزرگترین بازار پرامپت‌های AI با پیش‌نمایش زنده</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black leading-tight tracking-tight">
           با بهترین پرامپت های 
            <span className="text-brand-violet dark:text-purple-400" > پرامپتیفای </span> 
            ایده‌هات رو به واقعیت تبدیل کن
          </h1>

          <p className="text-slate-300 dark:text-slate-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            مجموعه‌ای از بهترین دستورات مهندسی شده همراه با مشاهده پیش‌نمایش دمو و خروجی واقعی
          </p>

          <div className="max-w-2xl mx-auto pt-2">
            <div
              onClick={() => navigate('/search')}
              className="bg-white dark:bg-[#140f26] border border-slate-200 dark:border-purple-800/40 rounded-2xl p-2 sm:p-2.5 sm:pl-4 flex items-center justify-between cursor-pointer shadow-xl hover:border-brand-violet transition-all group"
            >
              <div className="flex items-center gap-2 sm:gap-3 w-full pl-2">
                <Search className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400 group-hover:text-brand-violet transition-colors shrink-0" />
                <span className="text-slate-400 text-xs sm:text-sm truncate">جستجو بین بیش از ۱,۰۰۰ پرامپت...</span>
              </div>
              <span className="bg-brand-violet hover:bg-brand-violet-hover text-white text-xs font-semibold px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl shrink-0 transition-colors">
                جستجو
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* دسته‌بندی‌های سریع */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-7 relative z-20">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4">

          <Link to="/search?category=chatgpt" className="bg-white dark:bg-[#130f24] border border-slate-200/80 dark:border-purple-900/30 p-3 sm:p-4 rounded-2xl shadow-sm hover:border-brand-violet dark:hover:border-purple-500 transition-all flex items-center gap-2.5 sm:gap-3">
            <div className="p-2 sm:p-2.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 rounded-xl shrink-0">
              <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 truncate">ChatGPT</h3>
              <span className="text-[10px] text-slate-400 block truncate">تولید متن و سئو</span>
            </div>
          </Link>

          <Link to="/search?category=midjourney" className="bg-white dark:bg-[#130f24] border border-slate-200/80 dark:border-purple-900/30 p-3 sm:p-4 rounded-2xl shadow-sm hover:border-brand-violet dark:hover:border-purple-500 transition-all flex items-center gap-2.5 sm:gap-3">
            <div className="p-2 sm:p-2.5 bg-purple-50 dark:bg-purple-950/40 text-brand-violet dark:text-purple-400 rounded-xl shrink-0">
              <Image className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 truncate">Midjourney</h3>
              <span className="text-[10px] text-slate-400 block truncate">تصویر و هنر</span>
            </div>
          </Link>

          <Link to="/search?category=claude" className="bg-white dark:bg-[#130f24] border border-slate-200/80 dark:border-purple-900/30 p-3 sm:p-4 rounded-2xl shadow-sm hover:border-brand-violet dark:hover:border-purple-500 transition-all flex items-center gap-2.5 sm:gap-3">
            <div className="p-2 sm:p-2.5 bg-amber-50 dark:bg-amber-950/40 text-amber-600 rounded-xl shrink-0">
              <Code className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 truncate">Claude</h3>
              <span className="text-[10px] text-slate-400 block truncate">کد و تحلیل</span>
            </div>
          </Link>

          <Link to="/search?category=dalle" className="bg-white dark:bg-[#130f24] border border-slate-200/80 dark:border-purple-900/30 p-3 sm:p-4 rounded-2xl shadow-sm hover:border-brand-violet dark:hover:border-purple-500 transition-all flex items-center gap-2.5 sm:gap-3 col-span-2 sm:col-span-1">
            <div className="p-2 sm:p-2.5 bg-blue-50 dark:bg-blue-950/40 text-blue-600 rounded-xl shrink-0">
              <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 truncate">DALL-E 3</h3>
              <span className="text-[10px] text-slate-400 block truncate">لوگو و پوستر</span>
            </div>
          </Link>

        </div>
      </section>

      {/* لیست پرامپت‌ها */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-12 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-purple-900/20 pb-4">
          <div>
            <h2 className="text-base sm:text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-brand-violet" />
              پرامپت‌های محبوب و منتخب
            </h2>
            <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">امکان مشاهده پیش‌نمایش خروجی قبل از خرید</p>
          </div>

          <div className="flex items-center gap-1 bg-slate-200/60 dark:bg-[#130f24] p-1 rounded-xl self-start sm:self-auto text-[11px] sm:text-xs font-medium">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1 rounded-lg transition-all ${activeTab === 'all' ? 'bg-white dark:bg-purple-900/60 text-slate-900 dark:text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'}`}
            >
              همه
            </button>
            <button
              onClick={() => setActiveTab('text')}
              className={`px-3 py-1 rounded-lg transition-all ${activeTab === 'text' ? 'bg-white dark:bg-purple-900/60 text-slate-900 dark:text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'}`}
            >
              متنی
            </button>
            <button
              onClick={() => setActiveTab('image')}
              className={`px-3 py-1 rounded-lg transition-all ${activeTab === 'image' ? 'bg-white dark:bg-purple-900/60 text-slate-900 dark:text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'}`}
            >
              تصویری
            </button>
          </div>
        </div>

        {/* شبکه‌بندی ریسپانسیو کارت‌ها */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {featuredPrompts.map((prompt) => (
            <div
              key={prompt.id}
              className="bg-white dark:bg-[#130f24] border border-slate-200/80 dark:border-purple-900/30 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-brand-violet dark:hover:border-purple-500/50 transition-all flex flex-col justify-between group relative"
            >
              {prompt.image ? (
                <div className="relative h-40 sm:h-44 overflow-hidden bg-slate-100 dark:bg-slate-900">
                  <img
                    src={prompt.image}
                    alt={prompt.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-2.5 right-2.5 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-semibold px-2 py-0.5 rounded-lg">
                    {prompt.category}
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPreview(prompt);
                    }}
                    className="absolute bottom-2.5 left-2.5 bg-white/90 dark:bg-slate-900/90 hover:bg-brand-violet hover:text-white text-slate-800 dark:text-slate-100 text-[10px] sm:text-[11px] font-bold px-2.5 py-1 rounded-xl backdrop-blur-md transition-all flex items-center gap-1 shadow-md"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>مشاهده دمو</span>
                  </button>
                </div>
              ) : (
                <div className="p-4 sm:p-5 pb-0 flex items-center justify-between">
                  <span className="bg-brand-light dark:bg-purple-900/40 text-brand-violet dark:text-purple-300 text-[10px] font-bold px-2.5 py-1 rounded-lg">
                    {prompt.category}
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPreview(prompt);
                    }}
                    className="text-brand-violet dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/30 text-[11px] font-bold px-2 py-1 rounded-lg transition-all flex items-center gap-1"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>پیش‌نمایش دمو</span>
                  </button>
                </div>
              )}

              <div className="p-4 sm:p-5 space-y-3 cursor-pointer" onClick={() => handlePromptClick(prompt.id)}>
                <h3 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 leading-snug line-clamp-2 group-hover:text-brand-violet transition-colors">
                  {prompt.title}
                </h3>

                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-1">
                  <span className="text-[11px] font-medium">سازنده: {prompt.author}</span>
                  <div className="flex items-center gap-1 text-amber-500 font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-500" />
                    <span>{prompt.rating}</span>
                  </div>
                </div>
              </div>

              <div className="px-4 sm:px-5 py-3 bg-slate-50/80 dark:bg-[#18132d] border-t border-slate-100 dark:border-purple-900/20 flex items-center justify-between">
                <div>
                  <span className="text-xs sm:text-sm font-black text-slate-900 dark:text-slate-100">
                    {prompt.price.toLocaleString('fa-IR')}
                  </span>
                  <span className="text-[10px] text-slate-400 mr-1">تومان</span>
                </div>
                <button
                  onClick={() => handlePromptClick(prompt.id)}
                  className="bg-brand-violet hover:bg-brand-violet-hover text-white text-[11px] font-bold px-3 py-1.5 rounded-xl transition-all shadow-md shadow-purple-500/20"
                >
                  خرید پرامپت
                </button>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* بنر دعوت به فروشندگی */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-14">
        <div className="bg-gradient-to-r from-brand-deep to-slate-900 dark:from-[#130f24] dark:to-[#1a1333] text-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 border border-slate-800 dark:border-purple-800/30 text-center sm:text-right">
          <div className="space-y-1.5">
            <h3 className="text-base sm:text-lg font-extrabold">کسب درآمد از دانش پرامپت‌نویسی</h3>
            <p className="text-xs sm:text-sm text-slate-300 dark:text-slate-400">پرامپت‌های حرفه‌ای خود را ثبت کرده و بدون واسطه بفروشید.</p>
          </div>
          <Link
            to="/seller"
            className="w-full sm:w-auto bg-brand-violet hover:bg-brand-violet-hover text-white font-bold px-6 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm transition-all shrink-0 shadow-lg shadow-purple-600/30 text-center"
          >
            شروع فروشندگی
          </Link>
        </div>
      </section>

      {/* مودال پیش‌نمایش ریسپانسیو */}
      {selectedPreview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-sm transition-opacity">
          <div className="bg-white dark:bg-[#130f24] border border-slate-200 dark:border-purple-900/50 rounded-2xl sm:rounded-3xl max-w-xl w-full p-4 sm:p-6 shadow-2xl relative space-y-4 max-h-[85vh] overflow-y-auto">

            <div className="flex items-center justify-between border-b border-slate-100 dark:border-purple-900/30 pb-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500" />
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                  پیش‌نمایش خروجی واقعی AI
                </h3>
              </div>
              <button
                onClick={() => setSelectedPreview(null)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <span className="text-[10px] font-bold text-brand-violet dark:text-purple-400 bg-purple-50 dark:bg-purple-950/50 px-2 py-0.5 rounded-md">
                {selectedPreview.category}
              </span>
              <h4 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 mt-1.5">
                {selectedPreview.title}
              </h4>
            </div>

            <div className="space-y-1.5">
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">خروجی نمونه:</span>

              {selectedPreview.outputPreview.type === 'image' ? (
                <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-purple-900/30 max-h-60 sm:max-h-80 bg-slate-900">
                  <img src={selectedPreview.outputPreview.content} alt="دمو" className="w-full h-full object-cover" />
                </div>
              ) : selectedPreview.outputPreview.type === 'code' ? (
                <pre dir="ltr" className="bg-slate-900 text-purple-300 p-3 rounded-xl text-[11px] font-mono overflow-x-auto">
                  <code>{selectedPreview.outputPreview.content}</code>
                </pre>
              ) : (
                <div className="bg-slate-50 dark:bg-[#1a1433] p-3 rounded-xl border border-slate-200/80 dark:border-purple-900/30 text-xs text-slate-700 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                  {selectedPreview.outputPreview.content}
                </div>
              )}
            </div>

            <div className="pt-2 flex items-center justify-end gap-2 sm:gap-3 border-t border-slate-100 dark:border-purple-900/30">
              <button
                onClick={() => setSelectedPreview(null)}
                className="px-3 py-2 text-xs text-slate-500 font-medium"
              >
                انصراف
              </button>
              <button
                onClick={() => {
                  const id = selectedPreview.id;
                  setSelectedPreview(null);
                  handlePromptClick(id);
                }}
                className="bg-brand-violet hover:bg-brand-violet-hover text-white text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-md shadow-purple-500/20"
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