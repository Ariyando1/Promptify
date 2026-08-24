// src/pages/Categories.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Image, Code, Sparkles, Layers } from 'lucide-react';

export default function Categories() {
  const categories = [
    { 
      id: 'chatgpt', 
      title: 'ChatGPT', 
      icon: MessageSquare, 
      count: '۱۲۰+ پرامپت', 
      color: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-800/30' 
    },
    { 
      id: 'midjourney', 
      title: 'Midjourney', 
      icon: Image, 
      count: '۸۵+ پرامپت', 
      color: 'bg-purple-50 dark:bg-purple-950/40 text-[#7C3AED] dark:text-purple-400 border border-purple-100 dark:border-purple-800/30' 
    },
    { 
      id: 'claude', 
      title: 'Claude', 
      icon: Code, 
      count: '۴۵+ پرامپت', 
      color: 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-100 dark:border-amber-800/30' 
    },
    { 
      id: 'dalle', 
      title: 'DALL-E', 
      icon: Sparkles, 
      count: '۶۰+ پرامپت', 
      color: 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-800/30' 
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFC] dark:bg-[#090710] text-[#0F172A] dark:text-slate-100 dir-rtl font-sans py-6 sm:py-8 md:py-10 lg:py-12 xl:py-16 px-3 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6 lg:space-y-8">
        
        {/* هدر صفحه */}
        <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-sm transition-all">
          <h1 className="text-base sm:text-xl md:text-2xl lg:text-3xl font-black text-[#0F172A] dark:text-white flex items-center gap-2 sm:gap-3">
            <Layers className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-[#7C3AED]" />
            دسته‌بندی پرامپت‌ها
          </h1>
          <p className="text-xs sm:text-sm lg:text-base text-[#64748B] dark:text-slate-400 mt-1 sm:mt-1.5">
            مدل هوش مصنوعی مورد نظر خود را انتخاب کنید
          </p>
        </div>

        {/* شبکه‌بندی کارت‌های دسته‌بندی */}
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.id}
                to={`/search?category=${cat.id}`}
                className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl lg:rounded-3xl p-3.5 sm:p-4 lg:p-5 shadow-sm hover:shadow-md hover:border-[#7C3AED] dark:hover:border-purple-500/50 transition-all flex items-center gap-3 sm:gap-4 group active:scale-[0.98]"
              >
                <div className={`p-2.5 sm:p-3 lg:p-3.5 rounded-lg sm:rounded-xl shrink-0 transition-transform group-hover:scale-105 ${cat.color}`}>
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-xs sm:text-sm md:text-base font-bold text-[#0F172A] dark:text-slate-100 group-hover:text-[#7C3AED] dark:group-hover:text-purple-400 transition-colors truncate">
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
    </div>
  );
}