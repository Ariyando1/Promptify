// src/pages/PromptDetails.jsx
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShoppingBag, Star, ShieldCheck, ArrowRight, User, Tag, Copy, Check } from 'lucide-react';
import { dummyPrompts } from '../services/mockData';

export default function PromptDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { requireAuth } = useAuth();
  const [copied, setCopied] = useState(false);

  // پیدا کردن پرامپت بر اساس شناسه id
  const promptData = dummyPrompts.find((p) => String(p.id) === String(id)) || dummyPrompts[0];

  const handleAddToCart = () => {
    requireAuth(`/prompt/${id}`, () => {
      alert('پرامپت به لیست شما اضافه شد!');
      navigate('/cart');
    });
  };

  const handleCopyPrompt = () => {
    if (promptData.content) {
      navigator.clipboard.writeText(promptData.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFC] dark:bg-[#090710] text-[#0F172A] dark:text-slate-100 dir-rtl font-sans py-6 sm:py-8 md:py-10 lg:py-12 xl:py-16 px-3 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-24 transition-colors duration-300">
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
        
        {/* دکمه بازگشت */}
        <button 
          onClick={() => navigate(-1)} 
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#64748B] hover:text-[#7C3AED] dark:text-slate-400 dark:hover:text-purple-400 transition-colors cursor-pointer"
        >
          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" /> 
          <span>بازگشت به لیست</span>
        </button>

        {/* کارت اصلی جزئیات پرامپت */}
        <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-sm space-y-5 sm:space-y-6 transition-all">
          
          <div className="flex items-center justify-between gap-2">
            <span className="bg-purple-50 dark:bg-purple-950/40 text-[#7C3AED] dark:text-purple-300 border border-purple-100 dark:border-purple-800/30 font-bold px-3 py-1 rounded-lg text-xs sm:text-sm">
              {promptData.category}
            </span>
            <div className="flex items-center gap-1.5 text-amber-500 text-xs sm:text-sm font-bold bg-amber-50 dark:bg-amber-950/30 px-2.5 py-1 rounded-lg border border-amber-200/60 dark:border-amber-900/30">
              <Star className="w-4 h-4 fill-amber-500" />
              <span>{promptData.rating}</span>
              <span className="text-[#64748B] dark:text-slate-400 font-normal">({promptData.salesCount} استفاده)</span>
            </div>
          </div>

          <h1 className="text-base sm:text-xl md:text-2xl lg:text-3xl font-black text-[#0F172A] dark:text-white leading-snug sm:leading-tight">
            {promptData.title}
          </h1>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-3 sm:py-4 border-y border-slate-100 dark:border-purple-500/10 text-xs sm:text-sm text-[#64748B] dark:text-slate-400">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-[#7C3AED]" />
              <span>سازنده:</span>
              <span className="font-bold text-[#0F172A] dark:text-slate-200">{promptData.sellerName}</span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold">
              <ShieldCheck className="w-4.5 h-4.5" />
              <span>تست شده و رایگان</span>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-slate-200">توضیحات پرامپت</h3>
            <p className="text-xs sm:text-sm lg:text-base text-[#64748B] dark:text-slate-400 leading-relaxed sm:leading-relaxed">
              {promptData.description}
            </p>
          </div>

          {/* باکس متن اصلی پرامپت با قابلیت کپی */}
          {promptData.content && (
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between">
                <h3 className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-slate-200">متن دستور (Prompt)</h3>
                <button
                  onClick={handleCopyPrompt}
                  className="inline-flex items-center gap-1.5 text-xs text-[#7C3AED] dark:text-purple-400 hover:underline font-bold"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'کپی شد!' : 'کپی متن پرامپت'}</span>
                </button>
              </div>
              <div dir="ltr" className="bg-[#090710] border border-purple-500/20 text-slate-200 p-4 rounded-xl text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed max-h-60 overflow-y-auto">
                {promptData.content}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-2 pt-1">
            {promptData.tags?.map((tag, idx) => (
              <span 
                key={idx} 
                className="inline-flex items-center gap-1 bg-[#FAFAFC] dark:bg-[#0E0A21] border border-slate-200/80 dark:border-purple-500/15 text-[#64748B] dark:text-slate-300 text-[11px] sm:text-xs px-2.5 py-1 rounded-lg font-medium"
              >
                <Tag className="w-3 h-3 text-[#7C3AED]" />
                <span>{tag}</span>
              </span>
            ))}
          </div>

          <div className="bg-[#FAFAFC] dark:bg-[#0E0A21] border border-slate-200 dark:border-purple-500/20 rounded-xl sm:rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mt-6">
            <div>
              <span className="text-xs text-[#64748B] dark:text-slate-400 block font-medium">قیمت:</span>
              <span className="text-lg sm:text-2xl font-black text-emerald-500 dark:text-emerald-400">
                رایگان
              </span>
            </div>

            <button
              onClick={handleAddToCart}
              className="w-full sm:w-auto bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl text-xs sm:text-sm transition-all shadow-md shadow-purple-500/20 flex items-center justify-center gap-2 active:scale-95"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>دریافت رایگان</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}