// src/pages/PromptDetails.jsx
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShoppingBag, Star, ShieldCheck, Copy, Sparkles, ArrowRight } from 'lucide-react';

export default function PromptDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { requireAuth } = useAuth();

  // داده‌های نمونه پرامپت
  const promptData = {
    id,
    title: 'پرامپت پیشرفته تولید مقاله سئو شده با رعایت اصول لحن برند',
    category: 'ChatGPT',
    rating: 4.9,
    reviewsCount: 28,
    price: 150000,
    seller: 'علی محمدی',
    description: 'این پرامپت به شما کمک می‌کند مقالات بالای ۲۰۰۰ کلمه کاملاً سئو شده همراه با تیترهای H2 و H3 تولید کنید.',
    tags: ['سئو', 'تولید محتوا', 'ChatGPT-4', 'بلاگ']
  };

  const handleAddToCart = () => {
    // اجرای لاجیک دیوار ورود
    const isAuthenticated = requireAuth(`/prompt/${id}`, () => {
      // در صورت ورود کاربر، جنس به سبد اضافه شده و ریدایرکت می‌شود
      alert('محصول به سبد خرید اضافه شد!');
      navigate('/cart');
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dir-rtl font-sans py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* بازگشت */}
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-xs text-slate-500 hover:text-slate-800 transition-colors">
          <ArrowRight className="w-4 h-4" /> بازگشت به لیست
        </button>

        <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          
          {/* نشان و دسته‌بندی */}
          <div className="flex items-center justify-between">
            <span className="bg-indigo-50 text-indigo-600 font-semibold px-3 py-1 rounded-lg text-xs">
              {promptData.category}
            </span>
            <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
              <Star className="w-4 h-4 fill-amber-500" />
              <span>{promptData.rating}</span>
              <span className="text-slate-400 font-normal">({promptData.reviewsCount} نظر)</span>
            </div>
          </div>

          {/* عنوان */}
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
            {promptData.title}
          </h1>

          {/* فروشنده و ضمانت */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-y border-slate-100 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <span>فروشنده:</span>
              <span className="font-semibold text-slate-800">{promptData.seller}</span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-600 font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>تست شده و با تضمین کارکرد</span>
            </div>
          </div>

          {/* توضیحات */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-800">توضیحات پرامپت</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {promptData.description}
            </p>
          </div>

          {/* برچسب‌ها */}
          <div className="flex flex-wrap gap-2 pt-2">
            {promptData.tags.map((tag, idx) => (
              <span key={idx} className="bg-slate-100 text-slate-600 text-[11px] px-2.5 py-1 rounded-md">
                #{tag}
              </span>
            ))}
          </div>

          {/* باکس قیمت و دکمه خرید */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
            <div>
              <span className="text-xs text-slate-400 block">قیمت نهایی:</span>
              <span className="text-xl font-bold text-slate-900">{promptData.price.toLocaleString('fa-IR')} <span className="text-xs font-normal text-slate-500">تومان</span></span>
            </div>

            <button
              onClick={handleAddToCart}
              className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3.5 rounded-xl text-sm transition-all shadow-md flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>افزودن به سبد خرید</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}