// src/pages/Categories.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import {
  MessageSquare,
  Image,
  Code,
  Sparkles,
  Layers,
  Video,
  Palette,
  FileText,
  TrendingUp,
  Briefcase,
  Camera,
  BrainCircuit,
  Megaphone,
  PenTool
} from 'lucide-react';

export default function Categories() {
  // ۱. دسته‌بندی بر اساس مدل‌های هوش مصنوعی
  const aiModelCategories = [
    {
      id: 'chatgpt',
      title: 'ChatGPT & GPT-4o',
      icon: MessageSquare,
      count: '۱۵۰+ پرامپت',
      color: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-800/30'
    },
    {
      id: 'midjourney',
      title: 'Midjourney v6',
      icon: Image,
      count: '۱۱۰+ پرامپت',
      color: 'bg-purple-50 dark:bg-purple-950/40 text-[#7C3AED] dark:text-purple-400 border border-purple-100 dark:border-purple-800/30'
    },
    {
      id: 'claude',
      title: 'Claude 3.5 Sonnet',
      icon: Code,
      count: '۷۵+ پرامپت',
      color: 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-100 dark:border-amber-800/30'
    },
    {
      id: 'dalle',
      title: 'DALL-E 3',
      icon: Sparkles,
      count: '۸۰+ پرامپت',
      color: 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-800/30'
    },
  ];

  // ۲. دسته‌بندی‌های موضوعی و تخصصی (موضوعی)
  const topicCategories = [
    {
      id: 'content-seo',
      title: 'تولید محتوا و سئو',
      icon: FileText,
      count: '۹۵+ پرامپت',
      description: 'نوشتن مقاله، پست وبلاگ، کپشن اینستاگرام و استراتژی سئو',
      color: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400'
    },
    {
      id: 'coding-dev',
      title: 'برنامه‌نویسی و توسعه',
      icon: Code,
      count: '۸۵+ پرامپت',
      description: 'کدنویسی React، رفع باگ، کوئری SQL و معماری نرم‌افزار',
      color: 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400'
    },
    {
      id: 'marketing-ads',
      title: 'مارکتینگ و تبلیغات',
      icon: Megaphone,
      count: '۶۰+ پرامپت',
      description: 'متن تبلیغاتی (Copywriting)، ایمیل مارکتینگ و سناریو فروش',
      color: 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400'
    },
    {
      id: 'design-art',
      title: 'طراحی، هنر و پرتره',
      icon: Camera,
      count: '۱۲۰+ پرامپت',
      description: 'عکاسی سینمایی، طراحی کاراکتر، لوگو و گرافیک سه بعدی',
      color: 'bg-purple-50 dark:bg-purple-950/40 text-[#7C3AED] dark:text-purple-400'
    },
    {
      id: 'ui-ux-design',
      title: 'طراحی UI / UX',
      icon: Palette,
      count: '۴۰+ پرامپت',
      description: 'ایده‌پردازی رابط کاربری، کامپوننت‌های وب و دیزاین سیستم',
      color: 'bg-pink-50 dark:bg-pink-950/40 text-pink-600 dark:text-pink-400'
    },
    {
      id: 'business-finance',
      title: 'کسب‌وکار و مدیریت',
      icon: Briefcase,
      count: '۵۵+ پرامپت',
      description: 'بیزینس پلن، تحلیل بازار، نام‌گذاری برند و پرپوزال‌نویسی',
      color: 'bg-cyan-50 dark:bg-cyan-950/40 text-cyan-600 dark:text-cyan-400'
    },
    {
      id: 'video-animation',
      title: 'ویدیو و انیمیشن',
      icon: Video,
      count: '۳۵+ پرامپت',
      description: 'سناریو یوتیوب، دستور انیمیت عکس و پرامپت‌های RunWay/Sora',
      color: 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400'
    },
    {
      id: 'copywriting-creative',
      title: 'ایده‌پردازی و سناریو',
      icon: PenTool,
      count: '۴۵+ پرامپت',
      description: 'خلاقیت در نوشتن، داستان‌پردازی و طوفان فکری',
      color: 'bg-orange-50 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFC] dark:bg-[#090710] text-[#0F172A] dark:text-slate-100 dir-rtl font-sans py-6 sm:py-8 md:py-10 lg:py-12 xl:py-16 px-3 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10">

        {/* هدر صفحه */}
        <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-sm transition-all">
          <h1 className="text-base sm:text-xl md:text-2xl lg:text-3xl font-black text-[#0F172A] dark:text-white flex items-center gap-2 sm:gap-3">
            <Layers className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-[#7C3AED]" />
            دسته‌بندی پرامپت‌ها
          </h1>
          <p className="text-xs sm:text-sm lg:text-base text-[#64748B] dark:text-slate-400 mt-1 sm:mt-1.5">
            دستور مورد نظر خود را بر اساس مدل هوش مصنوعی یا موضوع تخصصی انتخاب کنید
          </p>
        </div>

        {/* بخش اول: مدل‌های هوش مصنوعی */}
        <div className="space-y-4">
          <h2 className="text-sm sm:text-base font-bold text-[#0F172A] dark:text-slate-200 flex items-center gap-2">
            <BrainCircuit className="w-4 h-4 text-[#7C3AED]" />
            بر اساس مدل هوش مصنوعی
          </h2>
          <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {aiModelCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.id}
                  to={`/search?model=${cat.id}`}
                  className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl p-3.5 sm:p-4 shadow-sm hover:shadow-md hover:border-[#7C3AED] dark:hover:border-purple-500/50 transition-all flex items-center gap-3 group active:scale-[0.98]"
                >
                  <div className={`p-2.5 sm:p-3 rounded-lg sm:rounded-xl shrink-0 transition-transform group-hover:scale-105 ${cat.color}`}>
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-slate-100 group-hover:text-[#7C3AED] dark:group-hover:text-purple-400 transition-colors truncate">
                      {cat.title}
                    </h3>
                    <span className="text-[10px] sm:text-xs text-[#64748B] dark:text-slate-400 mt-0.5 block truncate">
                      {cat.count}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* بخش دوم: دسته‌بندی‌های موضوعی */}
        <div className="space-y-4">
          <h2 className="text-sm sm:text-base font-bold text-[#0F172A] dark:text-slate-200 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#7C3AED]" />
            بر اساس موضوع و حوزه کاری
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {topicCategories.map((topic) => {
              const Icon = topic.icon;
              return (
                <Link
                  key={topic.id}
                  to={`/search?category=${topic.id}`}
                  className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl p-4 shadow-sm hover:shadow-lg hover:border-[#7C3AED] dark:hover:border-purple-500/50 transition-all flex flex-col justify-between space-y-3 group active:scale-[0.98]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className={`p-2.5 rounded-xl border border-slate-100 dark:border-purple-500/10 ${topic.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold text-[#7C3AED] dark:text-purple-400 bg-purple-50 dark:bg-purple-950/50 px-2 py-0.5 rounded-md">
                      {topic.count}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#0F172A] dark:text-slate-100 group-hover:text-[#7C3AED] dark:group-hover:text-purple-400 transition-colors">
                      {topic.title}
                    </h3>
                    <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                      {topic.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}