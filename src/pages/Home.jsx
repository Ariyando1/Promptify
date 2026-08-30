// src/pages/Home.jsx
import React, { useState, useMemo, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search, Sparkles, MessageSquare, Image as ImageIcon, Code, Zap,
  Eye, TrendingUp, X, CheckCircle2, BarChart3, SlidersHorizontal, ArrowUpDown,
  ChevronDown, ChevronUp, Briefcase, Video, Music, GraduationCap, Languages, Bot
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import PromptCard from '../components/PromptCard';

export default function Home() {
  const navigate = useNavigate();
  const { requireAuth } = useAuth();

  // Stateهای فیلتر و جستجو
  const [searchTerm, setSearchTerm] = useState('');
  const [activeType, setActiveType] = useState('all'); // all | text | image | code
  const [selectedModel, setSelectedModel] = useState('همه');
  const [priceType, setPriceType] = useState('all'); // all | free | paid
  const [sortBy, setSortBy] = useState('popular'); // popular | rating | price
  const [selectedPreview, setSelectedPreview] = useState(null);

  // State برای باز و بسته شدن دسته‌بندی‌ها
  const [showAllCategories, setShowAllCategories] = useState(false);

  // بستن مودال با دکمه Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedPreview(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // دسته‌بندی‌ها
  const categories = [
    { id: 'writing', name: 'نوشتن و محتوا', desc: 'مقالات، بلاگ و متن', icon: MessageSquare, href: '/search?category=writing' },
    { id: 'coding', name: 'کدنویسی و توسعه', desc: 'تولید کد، دیباگ و معماری', icon: Code, href: '/search?category=coding' },
    { id: 'marketing', name: 'بازاریابی و فروش', desc: 'کمپین، ایده و استراتژی', icon: Zap, href: '/search?category=marketing' },
    { id: 'image', name: 'طراحی و تصویر', desc: 'Midjourney و گرافیک', icon: ImageIcon, href: '/search?category=image' },
    { id: 'data', name: 'تحلیل داده', desc: 'گزارش‌گیری و فرمول‌نویسی', icon: BarChart3, href: '/search?category=data' },
    { id: 'business', name: 'کسب‌وکار و مدیریت', desc: 'بزینس پلن و ایمیل کاری', icon: Briefcase, href: '/search?category=business' },
    { id: 'video', name: 'ویدیو و انیمیشن', desc: 'Sora، Runway و سناریو', icon: Video, href: '/search?category=video' },
    { id: 'audio', name: 'موسیقی و صدا', desc: 'Suno، ترانه‌سرایی و پادکست', icon: Music, href: '/search?category=audio' },
    { id: 'education', name: 'آموزش و یادگیری', desc: 'خلاصه کتاب و تدریس', icon: GraduationCap, href: '/search?category=education' },
    { id: 'translation', name: 'ترجمه و زبان', desc: 'ترجمه تخصصی و مکالمه', icon: Languages, href: '/search?category=translation' },
    { id: 'ai-agents', name: 'عامل‌های هوشمند', desc: 'Custom GPTs و AutoGPT', icon: Bot, href: '/search?category=ai-agents' },
    { id: 'productivity', name: 'توسعه فردی', desc: 'برنامه‌ریزی و بهره‌وری', icon: Sparkles, href: '/search?category=productivity' },
  ];

  const visibleCategories = showAllCategories ? categories : categories.slice(0, 5);

  const featuredPrompts = [
    {
      id: '1',
      title: 'پرامپت خلق پرتره‌های سینمایی و رئالیستیک در استودیو',
      category: 'طراحی و تصویر',
      model: 'Midjourney',
      type: 'image',
      price: 120000,
      isFree: false,
      rating: 4.9,
      salesCount: 142,
      sellerName: 'آریا دیزاین',
      description: 'تولید تصاویر پرتره فوق‌العاده با جزئیات نورپردازی استودیویی و کیفیت 8K',
      outputPreview: {
        type: 'image',
        content: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1000&q=80',
      }
    },
    {
      id: '2',
      title: 'پرامپت تولید مقاله کامل سئو شده با لحن تخصصی برند',
      category: 'نوشتن و محتوا',
      model: 'ChatGPT',
      type: 'text',
      price: 0,
      isFree: true,
      rating: 4.8,
      salesCount: 89,
      sellerName: 'سئو پرو',
      description: 'ساختاربندی هوشمند متون وبلاگ، رعایت اصول سئو و کیوورد استافینگ استاندارد',
      outputPreview: {
        type: 'text',
        content: `عنوان: بررسی جامع آینده هوش مصنوعی در بازار کار\n\nمقدمه:\nتوسعه روزافزون مدل‌های زبانی مانند GPT-4 تحول عظیمی در کسب‌وکارها ایجاد کرده است...`,
      }
    },
    {
      id: '3',
      title: 'پکیج پرامپت‌های توسعه کامپوننت React و Tailwind CSS',
      category: 'کدنویسی و توسعه',
      model: 'Claude 3.5',
      type: 'code',
      price: 180000,
      isFree: false,
      rating: 5.0,
      salesCount: 210,
      sellerName: 'کد مستر',
      description: 'خلق کامپوننت‌های مدرن، کاملاً Responsive و کلین‌کد برای سیستم‌های دیزاین',
      outputPreview: {
        type: 'code',
        content: `export function Button({ children }) {\n  return (\n    <button className="bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold py-2 px-4 rounded-xl shadow-md transition-all">\n      {children}\n    </button>\n  );\n}`,
      }
    },
  ];

  // محاسبه هوشمند فیلترها
  const filteredPrompts = useMemo(() => {
    return featuredPrompts.filter((prompt) => {
      const matchesSearch = prompt.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            prompt.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = activeType === 'all' || prompt.type === activeType;
      const matchesModel = selectedModel === 'همه' || prompt.model === selectedModel;
      const matchesPrice = priceType === 'all' ? true : priceType === 'free' ? prompt.isFree : !prompt.isFree;

      return matchesSearch && matchesType && matchesModel && matchesPrice;
    }).sort((a, b) => {
      if (sortBy === 'popular') return b.salesCount - a.salesCount;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'price') return a.price - b.price;
      return 0;
    });
  }, [searchTerm, activeType, selectedModel, priceType, sortBy]);

  const handlePromptClick = (id) => {
    requireAuth(`/prompt/${id}`, () => {
      navigate(`/prompt/${id}`);
    });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#FAFAFC] dark:bg-[#090710] text-[#0F172A] dark:text-slate-100 font-sans pb-16 transition-colors duration-300 overflow-x-hidden">

      {/* Hero Section */}
      <section className="pt-6 xs:pt-8 sm:pt-12 md:pt-16 pb-10 sm:pb-16 lg:pb-20 px-3 xs:px-4 sm:px-6 lg:px-8 xl:px-12 relative overflow-hidden">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-60 xs:w-72 sm:w-[500px] md:w-[600px] h-60 xs:h-72 sm:h-[500px] md:h-[600px] bg-purple-500/10 dark:bg-purple-600/15 rounded-full blur-3xl pointer-events-none -z-0"></div>

        <div className="max-w-xl md:max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto text-center space-y-4 xs:space-y-5 sm:space-y-6 relative z-10">
          <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl 2xl:text-7xl font-black leading-snug xs:leading-tight tracking-tight text-[#0F172A] dark:text-white">
            <span>پرامپت حرفه‌ای برای هر ایده‌ای</span> <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-500 dark:from-purple-400 dark:to-indigo-300">
              همین‌جا آماده است
            </span>
          </h1>

          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm md:text-base lg:text-lg max-w-xs xs:max-w-md sm:max-w-xl md:max-w-2xl mx-auto leading-relaxed font-medium">
            مجموعه کامل پرامپت‌های تست‌شده برای ChatGPT ،Claude ،Midjourney و سایر ابزارها.
          </p>

          {/* فرم جستجو با دکمه کامپکت در موبایل */}
          <form onSubmit={handleSearchSubmit} className="max-w-md xs:max-w-lg sm:max-w-xl md:max-w-2xl mx-auto pt-2 xs:pt-3">
            <div className="bg-white dark:bg-[#130E2A] border border-slate-200/90 dark:border-purple-500/30 rounded-2xl p-1.5 xs:p-2 flex items-center justify-between shadow-xl shadow-purple-900/5 focus-within:border-[#7C3AED] transition-all">
              <div className="flex items-center gap-2 sm:gap-3 w-full px-2">
                <Search className="w-4 h-4 xs:w-5 xs:h-5 text-slate-400 shrink-0" />
                <input
                  type="text"
                  placeholder="چه چیزی می‌خواهی با AI بسازی؟..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-transparent text-slate-800 dark:text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none font-medium"
                />
              </div>
              
              {/* اصلاح پدینگ و عرض دکمه جهت جلوگیری از بزرگ شدن در موبایل */}
              <button 
                type="submit"
                className="bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs sm:text-sm font-bold px-3 sm:px-6 py-2 sm:py-2.5 rounded-xl shrink-0 transition-colors shadow-md shadow-purple-500/20 active:scale-95 whitespace-nowrap"
              >
                جستجو
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* دسته‌بندی‌ها */}
      <section className="max-w-full sm:max-w-2xl md:max-w-4xl lg:max-w-6xl xl:max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 xl:px-12 mt-2 relative z-10">
        <div className="flex items-center justify-between mb-3 xs:mb-4">
          <h2 className="text-xs xs:text-sm sm:text-base font-extrabold text-slate-800 dark:text-slate-200">
            دسته‌بندی‌های موضوعی
          </h2>
          <button 
            onClick={() => setShowAllCategories(!showAllCategories)} 
            className="text-[11px] xs:text-xs text-[#7C3AED] dark:text-purple-400 hover:underline font-bold flex items-center gap-1 cursor-pointer select-none"
          >
            <span>{showAllCategories ? 'نمایش کمتر' : 'مشاهده دیگر دسته‌بندی‌ها'}</span>
            {showAllCategories ? (
              <ChevronUp className="w-3.5 h-3.5 xs:w-4 xs:h-4" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 xs:w-4 xs:h-4" />
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 xs:gap-3 sm:gap-4 transition-all duration-300">
          {visibleCategories.map((cat) => {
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

      {/* بخش پرامپت‌ها و فیلترها */}
      <section className="max-w-full sm:max-w-2xl md:max-w-4xl lg:max-w-6xl xl:max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 xl:px-12 mt-10 xs:mt-12 sm:mt-16 space-y-5">
        
        {/* نوار ابزار فیلترها */}
        <div className="flex flex-col gap-4 border-b border-slate-200 dark:border-purple-500/20 pb-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-sm xs:text-base sm:text-lg md:text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#7C3AED]" />
                پرامپت‌های محبوب و منتخب
              </h2>
              <p className="text-[11px] xs:text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
                نمایش {filteredPrompts.length} پرامپت با قابلیت مشاهده پیش‌نمایش خروجی
              </p>
            </div>

            {/* تب‌های نوع پرامپت */}
            <div className="flex items-center gap-1 bg-slate-200/60 dark:bg-[#130E2A] p-1 rounded-xl text-[11px] xs:text-xs font-medium border border-slate-200/60 dark:border-purple-500/20 overflow-x-auto">
              {[
                { id: 'all', label: 'همه' },
                { id: 'text', label: 'متنی' },
                { id: 'image', label: 'تصویری' },
                { id: 'code', label: 'کدنویسی' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveType(tab.id)}
                  className={`px-3 py-1.5 rounded-lg transition-all shrink-0 select-none ${
                    activeType === tab.id
                      ? 'bg-white dark:bg-[#7C3AED] text-[#7C3AED] dark:text-white shadow-sm font-bold'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* فیلترهای تکمیلی */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              {/* فیلتر مدل */}
              <div className="flex items-center gap-1.5 bg-white dark:bg-[#130E2A] px-3 py-1.5 rounded-xl border border-slate-200 dark:border-purple-500/20">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#7C3AED]" />
                <span className="text-slate-500 dark:text-slate-400">مدل:</span>
                <select
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value)}
                  className="bg-transparent text-slate-800 dark:text-slate-200 font-bold focus:outline-none cursor-pointer"
                >
                  <option value="همه">همه مدل‌ها</option>
                  <option value="ChatGPT">ChatGPT</option>
                  <option value="Midjourney">Midjourney</option>
                  <option value="Claude 3.5">Claude 3.5</option>
                </select>
              </div>

              {/* فیلتر قیمت */}
              <div className="flex items-center gap-1 bg-white dark:bg-[#130E2A] p-1 rounded-xl border border-slate-200 dark:border-purple-500/20">
                {[
                  { id: 'all', label: 'همه' },
                  { id: 'free', label: 'رایگان' },
                  { id: 'paid', label: 'پولی' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setPriceType(item.id)}
                    className={`px-2.5 py-1 rounded-lg transition-all select-none ${
                      priceType === item.id
                        ? 'bg-purple-100 dark:bg-purple-900/40 text-[#7C3AED] dark:text-purple-300 font-bold'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* مرتب‌سازی */}
            <div className="flex items-center gap-1.5 bg-white dark:bg-[#130E2A] px-3 py-1.5 rounded-xl border border-slate-200 dark:border-purple-500/20">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-500 dark:text-slate-400">ترتیب:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-slate-800 dark:text-slate-200 font-bold focus:outline-none cursor-pointer"
              >
                <option value="popular">محبوب‌ترین</option>
                <option value="rating">بالاترین امتیاز</option>
                <option value="price">ارزان‌ترین</option>
              </select>
            </div>
          </div>
        </div>

        {/* گرید کارت‌ها */}
        {filteredPrompts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 xs:gap-5 sm:gap-6">
            {filteredPrompts.map((prompt) => (
              <div key={prompt.id} className="relative group">
                <PromptCard prompt={prompt} />
                <button
                  onClick={() => setSelectedPreview(prompt)}
                  className="absolute top-3 left-3 bg-slate-900/80 hover:bg-[#7C3AED] text-white text-[10px] xs:text-xs font-bold px-2.5 xs:px-3 py-1 xs:py-1.5 rounded-lg backdrop-blur-md transition-all flex items-center gap-1 xs:gap-1.5 shadow-md z-10 border border-white/10 active:scale-95"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>دمو</span>
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white dark:bg-[#130E2A] rounded-2xl border border-dashed border-slate-200 dark:border-purple-500/20">
            <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-medium">
              هیچ پرامپتی با فیلترهای انتخابی پیدا نشد.
            </p>
          </div>
        )}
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
            className="w-full sm:w-auto bg-[#7C3AED] hover:bg-[#6D28D9] active:scale-95 text-white font-bold px-5 py-2.5 sm:px-7 sm:py-3 rounded-xl text-xs sm:text-sm transition-all shrink-0 shadow-lg shadow-purple-500/25 text-center"
          >
            شروع فروشندگی
          </Link>
        </div>
      </section>

      {/* مودال پیش‌نمایش خروجی */}
      {selectedPreview && (
        <div 
          onClick={() => setSelectedPreview(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 xs:p-4 bg-slate-950/60 backdrop-blur-sm transition-opacity"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-[#130E2A] border border-slate-200 dark:border-purple-500/30 rounded-2xl sm:rounded-3xl max-w-sm xs:max-w-md sm:max-w-lg w-full p-4 xs:p-5 sm:p-6 shadow-2xl relative space-y-3 xs:space-y-4 max-h-[85vh] xs:max-h-[90vh] overflow-y-auto"
          >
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
                {selectedPreview.category} • {selectedPreview.model}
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
                {selectedPreview.isFree ? 'دریافت رایگان' : `خرید پرامپت (${selectedPreview.price.toLocaleString('fa-IR')} تومان)`}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}