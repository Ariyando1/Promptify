// src/pages/SearchPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Clock, TrendingUp, Filter, Star, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { requireAuth } = useAuth();

  // داده‌های نمونه (Mock Data)
  const recentSearches = ['مقاله سئو شده', 'کد پایتون', 'پرتره آبرنگ'];
  const popularSearches = ['طراحی لوگو', 'UI/UX', 'تولید محتوای اینستاگرام'];
  
  const mockResults = [
    { id: '1', title: 'پرامپت تولید مقاله سئو شده', category: 'ChatGPT', price: 150000, rating: 4.9 },
    { id: '2', title: 'پرامپت پرتره رئالیستیک', category: 'Midjourney', price: 85000, rating: 4.7 },
    { id: '3', title: 'کدنویسی خودکار React Component', category: 'Claude', price: 200000, rating: 5.0 },
  ];

  const handleResultClick = (id) => {
    // کلیک روی نتیجه جستجو کاربر را به دیوار ورود هدایت می‌کند
    requireAuth(`/prompt/${id}`, () => {
      navigate(`/prompt/${id}`);
    });
  };

  return (
    <div className="min-h-screen bg-[#FAFAFC] dark:bg-[#090710] text-[#0F172A] dark:text-slate-100 dir-rtl font-sans py-6 sm:py-8 md:py-10 lg:py-12 xl:py-16 px-3 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-24 transition-colors duration-300">
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
        
        {/* نوار جستجو */}
        <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-sm flex items-center gap-2 sm:gap-3 sticky top-4 z-10 transition-all">
          <Search className="w-5 h-5 text-[#64748B] dark:text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="جستجوی پرامپت (مثال: تولید محتوا...)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent border-none focus:outline-none text-xs sm:text-sm text-[#0F172A] dark:text-slate-100 placeholder:text-[#64748B] dark:placeholder:text-slate-500 font-medium"
            autoFocus
          />
          {query && (
            <button 
              onClick={() => setQuery('')}
              className="p-1 text-[#64748B] hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button className="p-2 bg-[#FAFAFC] dark:bg-[#0E0A21] border border-slate-200/80 dark:border-purple-500/20 text-[#64748B] dark:text-slate-300 rounded-xl hover:text-[#7C3AED] dark:hover:text-purple-400 transition-colors shrink-0">
            <Filter className="w-4 h-4" />
          </button>
        </div>

        {/* حالت بدون جستجو (پیشنهادات و تاریخچه) */}
        {!query && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            
            {/* جستجوهای اخیر */}
            <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl p-4 sm:p-5 shadow-sm space-y-3 sm:space-y-4 transition-all">
              <div className="flex items-center gap-2 text-[#0F172A] dark:text-slate-200 font-bold text-xs sm:text-sm">
                <Clock className="w-4 h-4 text-[#7C3AED]" />
                <h3>جستجوهای اخیر</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((item, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => setQuery(item)} 
                    className="bg-[#FAFAFC] dark:bg-[#0E0A21] border border-slate-200/80 dark:border-purple-500/15 text-[#64748B] dark:text-slate-300 px-3 py-1.5 rounded-lg text-xs font-medium hover:text-[#7C3AED] dark:hover:text-purple-300 hover:border-purple-300 transition-all active:scale-95"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* پرطرفدارترین‌ها */}
            <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl p-4 sm:p-5 shadow-sm space-y-3 sm:space-y-4 transition-all">
              <div className="flex items-center gap-2 text-[#0F172A] dark:text-slate-200 font-bold text-xs sm:text-sm">
                <TrendingUp className="w-4 h-4 text-[#7C3AED]" />
                <h3>پرطرفدارترین‌ها</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((item, idx) => (
                  <button 
                    key={idx} 
                    onClick={() => setQuery(item)} 
                    className="bg-purple-50 dark:bg-purple-950/40 text-[#7C3AED] dark:text-purple-300 border border-purple-100 dark:border-purple-800/30 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-purple-100 dark:hover:bg-purple-900/50 transition-all active:scale-95"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* نتایج جستجو */}
        {query && (
          <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl p-4 sm:p-5 shadow-sm space-y-4 transition-all">
            <h3 className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-white border-b border-slate-100 dark:border-purple-500/10 pb-3">
              نتایج برای «<span className="text-[#7C3AED]">{query}</span>»
            </h3>
            
            <div className="space-y-2 sm:space-y-3">
              {mockResults.map((result) => (
                <div 
                  key={result.id}
                  onClick={() => handleResultClick(result.id)}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-[#FAFAFC] dark:bg-[#0E0A21] border border-slate-200/60 dark:border-purple-500/15 hover:border-[#7C3AED] dark:hover:border-purple-500 cursor-pointer transition-all gap-2 sm:gap-4 active:scale-[0.99]"
                >
                  <div className="space-y-1.5">
                    <h4 className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-slate-100">{result.title}</h4>
                    <div className="flex items-center gap-2.5">
                      <span className="text-[10px] sm:text-xs bg-purple-50 dark:bg-purple-950/50 text-[#7C3AED] dark:text-purple-300 px-2 py-0.5 rounded font-bold border border-purple-100 dark:border-purple-800/30">
                        {result.category}
                      </span>
                      <div className="flex items-center gap-1 text-amber-500 text-[11px] sm:text-xs font-bold">
                        <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-amber-500" />
                        <span>{result.rating}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="self-end sm:self-center">
                    <span className="text-xs sm:text-sm font-black text-[#7C3AED] dark:text-purple-400">
                      {result.price.toLocaleString('fa-IR')} <span className="text-[10px] font-normal text-[#64748B] dark:text-slate-400">تومان</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}