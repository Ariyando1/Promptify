// src/components/PromptCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingBag, User, ArrowLeft } from 'lucide-react';

export default function PromptCard({ prompt }) {
  const isFree = prompt.price === 0;

  return (
    <div className="group bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-500/10 dark:hover:border-purple-500/40 dir-rtl font-sans">
      {/* بخش تصویر پیش‌نمایش یا کاور متنی */}
      <div className="relative h-44 sm:h-48 w-full bg-[#FAFAFC] dark:bg-[#0E0A21] overflow-hidden">
        {prompt.sampleOutput ? (
          <img 
            src={prompt.sampleOutput} 
            alt={prompt.title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#64748B] dark:text-slate-400 font-bold text-base sm:text-lg">
            <span>{prompt.category}</span>
          </div>
        )}
        
        {/* بج دسته‌بندی */}
        <span className="absolute top-3 right-3 bg-[#090710]/70 dark:bg-[#090710]/80 backdrop-blur-md text-white dark:text-slate-200 text-[11px] sm:text-xs font-semibold px-2.5 py-1 rounded-lg border border-white/10">
          {prompt.category}
        </span>
      </div>

      {/* محتوای کارت */}
      <div className="p-4 sm:p-5 flex flex-col flex-grow gap-3">
        <h3 className="text-sm sm:text-base font-bold text-[#0F172A] dark:text-slate-100 line-clamp-1 group-hover:text-[#7C3AED] dark:group-hover:text-purple-400 transition-colors">
          {prompt.title}
        </h3>
        
        <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 line-clamp-2 leading-relaxed font-medium">
          {prompt.description}
        </p>

        {/* اطلاعات فروشنده و امتیاز */}
        <div className="flex items-center justify-between text-xs text-[#64748B] dark:text-slate-400 mt-auto pt-2 font-medium">
          <div className="flex items-center gap-1.5 truncate">
            <User className="w-3.5 h-3.5 text-[#7C3AED] dark:text-purple-400 shrink-0" />
            <span className="truncate">{prompt.sellerName}</span>
          </div>

          <div className="flex items-center gap-1 shrink-0 font-semibold dir-ltr">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="text-[#0F172A] dark:text-slate-200">{prompt.rating}</span>
            <span className="text-[#64748B] dark:text-slate-500">({prompt.salesCount})</span>
          </div>
        </div>

        {/* فوتر کارت و دکمه اکشن */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-purple-500/15 mt-1">
          <div className="text-xs sm:text-sm font-extrabold">
            {isFree ? (
              <span className="text-emerald-500 dark:text-emerald-400">رایگان</span>
            ) : (
              <span className="text-[#0F172A] dark:text-slate-100">
                {prompt.price.toLocaleString('fa-IR')} <span className="text-[10px] font-normal text-[#64748B] dark:text-slate-400">تومان</span>
              </span>
            )}
          </div>
          
          <Link 
            to={`/prompt/${prompt.id}`} 
            className="inline-flex items-center gap-1 bg-[#7C3AED] hover:bg-[#6D28D9] active:scale-95 text-white font-bold text-xs px-3 sm:px-3.5 py-2 rounded-xl transition-all shadow-md shadow-purple-500/20"
          >
            <span>مشاهده</span>
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
          </Link>
        </div>
      </div>
    </div>
  );
}