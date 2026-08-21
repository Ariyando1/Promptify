// src/pages/SearchPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Clock, TrendingUp, Filter, Star } from 'lucide-react';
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
    // طبق سند: کلیک روی نتیجه جستجو کاربر را به دیوار ورود هدایت می‌کند
    requireAuth(`/prompt/${id}`, () => {
      navigate(`/prompt/${id}`);
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dir-rtl font-sans py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* نوار جستجو */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm flex items-center gap-3 sticky top-4 z-10">
          <Search className="w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="جستجوی پرامپت (مثال: تولید محتوا...)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent border-none focus:outline-none text-sm"
            autoFocus
          />
          <button className="p-2 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-colors">
            <Filter className="w-4 h-4" />
          </button>
        </div>

        {/* حالت بدون جستجو (پیشنهادات و تاریخچه) */}
        {!query && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-slate-700 font-semibold text-sm">
                <Clock className="w-4 h-4 text-slate-400" />
                <h3>جستجوهای اخیر</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((item, idx) => (
                  <button key={idx} onClick={() => setQuery(item)} className="bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg text-xs hover:bg-slate-200 transition-colors">
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-slate-700 font-semibold text-sm">
                <TrendingUp className="w-4 h-4 text-indigo-500" />
                <h3>پرطرفدارترین‌ها</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((item, idx) => (
                  <button key={idx} onClick={() => setQuery(item)} className="bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-lg text-xs hover:bg-indigo-100 transition-colors">
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* نتایج جستجو */}
        {query && (
          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">نتایج برای «{query}»</h3>
            <div className="space-y-3">
              {mockResults.map((result) => (
                <div 
                  key={result.id}
                  onClick={() => handleResultClick(result.id)}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 cursor-pointer border border-transparent hover:border-slate-100 transition-all"
                >
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800">{result.title}</h4>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded font-medium">{result.category}</span>
                      <div className="flex items-center gap-1 text-amber-500 text-[11px] font-bold">
                        <Star className="w-3 h-3 fill-amber-500" />
                        <span>{result.rating}</span>
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-indigo-600">{result.price.toLocaleString('fa-IR')} تومان</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
