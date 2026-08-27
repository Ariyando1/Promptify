import React, { useState, useMemo } from 'react';
import { 
  Search, Filter, Sparkles, Star, Tag, SlidersHorizontal, 
  Flame, DollarSign, CheckCircle2, ArrowUpDown, Bot, Layers 
} from 'lucide-react';

// داده‌های نمونه برای پرامپت‌ها
const MOCK_PROMPTS = [
  {
    id: '1',
    title: 'مولد لوگو و تایپوگرافی مدرن',
    description: 'ساخت لوگوهای حرفه‌ای و مینیمال با جزئیات بالا مناسب برای برندسازی و استارتاپ‌ها.',
    category: 'تصویرسازی',
    model: 'Midjourney',
    price: 49000,
    isFree: false,
    rating: 4.9,
    reviewsCount: 128,
    author: 'علی محمدی',
    salesCount: 450,
    tags: ['لوگو', 'برندسازی', 'دیزاین']
  },
  {
    id: '2',
    title: 'دستیار کدنویسی و ریفکتور React',
    description: 'پرامپت تخصصی برای تولید کامپوننت‌های بهینه با React و Tailwind CSS همراه با TypeScript.',
    category: 'برنامه‌نویسی',
    model: 'ChatGPT',
    price: 0,
    isFree: true,
    rating: 4.8,
    reviewsCount: 95,
    author: 'سارا احمدی',
    salesCount: 1200,
    tags: ['React', 'Frontend', 'توسعه']
  },
  {
    id: '3',
    title: 'نویسنده مقالات جامع سئو شده',
    description: 'تولید محتوای متنی بلند، یونیک و بهینه‌سازی شده برای گوگل بر اساس کلمات کلیدی.',
    category: 'تولید محتوا',
    model: 'Claude',
    price: 79000,
    isFree: false,
    rating: 4.7,
    reviewsCount: 64,
    author: 'رضا حسینی',
    salesCount: 310,
    tags: ['سئو', 'وبلاگ', 'مارکتینگ']
  },
  {
    id: '4',
    title: 'پرامپت پرتره‌های رئالیستیک و آتلیه‌ای',
    description: 'خلق تصاویر چهره پرجزئیات با نورپردازی طبیعی و کیفیت cinematic.',
    category: 'تصویرسازی',
    model: 'Midjourney',
    price: 35000,
    isFree: false,
    rating: 5.0,
    reviewsCount: 42,
    author: 'مهدی کریمی',
    salesCount: 180,
    tags: ['پرتره', 'عکاسی', 'هنر']
  }
];

const CATEGORIES = ['همه', 'تصویرسازی', 'برنامه‌نویسی', 'تولید محتوا', 'کسب‌وکار', 'ترجمه'];
const AI_MODELS = ['همه', 'ChatGPT', 'Midjourney', 'Claude', 'Stable Diffusion'];

export default function ExploreMarketplace() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('همه');
  const [selectedModel, setSelectedModel] = useState('همه');
  const [priceType, setPriceType] = useState('all'); // 'all' | 'free' | 'paid'
  const [sortBy, setSortBy] = useState('popular'); // 'popular' | 'newest' | 'rating' | 'price'

  // فیلتر و مرتب‌سازی بهینه پرامپت‌ها
  const filteredPrompts = useMemo(() => {
    return MOCK_PROMPTS.filter((prompt) => {
      const matchesSearch = prompt.title.includes(searchTerm) || 
                            prompt.description.includes(searchTerm) ||
                            prompt.tags.some(tag => tag.includes(searchTerm));
      const matchesCategory = selectedCategory === 'همه' || prompt.category === selectedCategory;
      const matchesModel = selectedModel === 'همه' || prompt.model === selectedModel;
      const matchesPrice = priceType === 'all' ? true : priceType === 'free' ? prompt.isFree : !prompt.isFree;

      return matchesSearch && matchesCategory && matchesModel && matchesPrice;
    }).sort((a, b) => {
      if (sortBy === 'popular') return b.salesCount - a.salesCount;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'price') return a.price - b.price;
      return 0;
    });
  }, [searchTerm, selectedCategory, selectedModel, priceType, sortBy]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-4 sm:p-6 md:p-8 dir-rtl font-vazir">
      {/* هدر و بخش جستجوی اصلی */}
      <div className="max-w-7xl mx-auto mb-8 text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3 flex items-center justify-center gap-2">
          <Sparkles className="text-amber-400 w-8 h-8" />
          کاوش در بازار پرامپت‌ها
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto mb-6">
          بهترین پرامپت‌های آماده و تست‌شده برای ChatGPT، Midjourney، Claude و دیگر مدل‌های هوش مصنوعی
        </p>

        {/* نوار جستجو */}
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="جستجوی پرامپت، موضوع، کلیدواژه..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pr-12 pl-4 py-3.5 bg-slate-800/90 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all shadow-lg"
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* نوار کناری فیلترها (Sidebar) */}
        <div className="bg-slate-800/50 border border-slate-700/60 p-5 rounded-2xl h-fit space-y-6 sticky top-6">
          <div className="flex items-center justify-between border-b border-slate-700 pb-3">
            <span className="font-bold text-lg flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5 text-indigo-400" />
              فیلترهای پیشرفته
            </span>
          </div>

          {/* فیلتر دسته‌بندی */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2 flex items-center gap-2">
              <Layers className="w-4 h-4 text-slate-400" />
              دسته‌بندی
            </label>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    selectedCategory === cat
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'bg-slate-700/50 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* فیلتر مدل هوش مصنوعی */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2 flex items-center gap-2">
              <Bot className="w-4 h-4 text-slate-400" />
              مدل هوش مصنوعی
            </label>
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
            >
              {AI_MODELS.map((model) => (
                <option key={model} value={model}>{model}</option>
              ))}
            </select>
          </div>

          {/* فیلتر نوع قیمت */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2 flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-slate-400" />
              نوع قیمت
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'all', label: 'همه' },
                { id: 'free', label: 'رایگان' },
                { id: 'paid', label: 'پولی' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setPriceType(item.id)}
                  className={`py-1.5 rounded-lg text-xs font-medium text-center border transition-all ${
                    priceType === item.id
                      ? 'border-indigo-500 bg-indigo-500/10 text-indigo-300'
                      : 'border-slate-700 bg-slate-900/40 text-slate-400 hover:border-slate-600'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* لیست اصلی پرامپت‌ها */}
        <div className="lg:col-span-3 space-y-6">
          {/* نوار مرتب‌سازی و آمار */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-800/30 p-4 rounded-xl border border-slate-700/40">
            <span className="text-sm text-slate-400">
              نمایش <strong className="text-white">{filteredPrompts.length}</strong> پرامپت
            </span>

            <div className="flex items-center gap-2 text-sm w-full sm:w-auto">
              <ArrowUpDown className="w-4 h-4 text-slate-400" />
              <span className="text-slate-400 shrink-0">مرتب‌سازی:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="popular">محبوب‌ترین</option>
                <option value="rating">بالاترین امتیاز</option>
                <option value="price">ارزان‌ترین</option>
              </select>
            </div>
          </div>

          {/* گرید کارت‌های پرامپت */}
          {filteredPrompts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredPrompts.map((prompt) => (
                <div
                  key={prompt.id}
                  className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-5 flex flex-col justify-between hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/5 transition-all group"
                >
                  <div>
                    {/* نشان مدل و دسته */}
                    <div className="flex justify-between items-center mb-3">
                      <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                        {prompt.model}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Tag className="w-3.5 h-3.5" />
                        {prompt.category}
                      </span>
                    </div>

                    {/* عنوان و توضیحات */}
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                      {prompt.title}
                    </h3>
                    <p className="text-slate-400 text-xs leading-relaxed mb-4 line-clamp-2">
                      {prompt.description}
                    </p>

                    {/* تگ‌ها */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {prompt.tags.map((tag) => (
                        <span key={tag} className="text-[10px] bg-slate-700/40 text-slate-300 px-2 py-0.5 rounded">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* فوتر کارت: قیمت، امتیاز و دکمه */}
                  <div className="border-t border-slate-700/60 pt-4 mt-2 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center text-amber-400 text-xs font-bold gap-1">
                        <Star className="w-4 h-4 fill-amber-400" />
                        {prompt.rating}
                      </div>
                      <span className="text-slate-500 text-xs">({prompt.salesCount} فروش)</span>
                    </div>

                    <div className="text-left">
                      {prompt.isFree ? (
                        <span className="text-emerald-400 font-bold text-sm bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
                          رایگان
                        </span>
                      ) : (
                        <span className="text-white font-bold text-base">
                          {prompt.price.toLocaleString('fa-IR')} <span className="text-xs text-slate-400 font-normal">تومان</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-slate-800/20 rounded-2xl border border-dashed border-slate-700">
              <p className="text-slate-400 text-sm">هیچ پرامپتی با مشخصات انتخابی یافت نشد.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}