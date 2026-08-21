// src/pages/Cart.jsx
import React, { useState } from 'react';
import { Trash2, Tag, Check, CreditCard, ArrowLeft, ShoppingBag, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Cart() {
  const [cartItems, setCartItems] = useState([
    { id: '1', title: 'پرامپت تولید مقاله سئو شده با لحن تخصصی', category: 'ChatGPT', price: 150000 },
    { id: '2', title: 'پرامپت خلق پرتره‌های سینمایی و رئالیستیک', category: 'Midjourney', price: 85000 },
  ]);

  const [discountCode, setDiscountCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [discountStatus, setDiscountStatus] = useState({ type: null, message: '' });

  const subtotal = cartItems.reduce((acc, item) => acc + item.price, 0);
  const total = Math.max(0, subtotal - discountAmount);

  const handleApplyDiscount = (e) => {
    e.preventDefault();
    if (!discountCode.trim()) return;

    if (discountCode.trim().toUpperCase() === 'PROMPTIFY') {
      setDiscountAmount(35000);
      setDiscountStatus({ type: 'success', message: 'کد تخفیف با موفقیت اعمال شد.' });
    } else {
      setDiscountStatus({ type: 'error', message: 'کد تخفیف وارد شده نامعتبر است.' });
    }
  };

  const handleRemoveItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-4 dir-rtl bg-slate-50 dark:bg-[#0B0719] text-slate-800 dark:text-slate-100 transition-colors">
        <div className="w-16 h-16 bg-violet-100 dark:bg-violet-950/50 rounded-2xl flex items-center justify-center text-violet-600 dark:text-violet-400 mb-4 border border-violet-200 dark:border-violet-800/30">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-lg font-bold mb-1">سبد خرید شما خالی است</h2>
        <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm max-w-sm mb-6">
          می‌توانید برای مشاهده و خرید پرامپت‌های هوش مصنوعی به صفحه اصلی مراجعه کنید.
        </p>
        <Link 
          to="/" 
          className="bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold px-6 py-3 rounded-xl transition-all shadow-lg shadow-violet-600/25 active:scale-95"
        >
          مشاهده پرامپت‌ها
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B0719] text-slate-800 dark:text-slate-100 dir-rtl font-sans py-8 sm:py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8">
        
        {/* هدر صفحه */}
        <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-violet-900/20 pb-4">
          <h1 className="text-lg sm:text-2xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-violet-500" />
            سبد خرید و تسویه‌حساب
          </h1>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-200/60 dark:bg-[#130E2A] px-3 py-1 rounded-lg border border-transparent dark:border-violet-500/10">
            {cartItems.length.toLocaleString('fa-IR')} آیتم
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* لیست اقلام سبد */}
          <div className="lg:col-span-2 space-y-3">
            {cartItems.map((item) => (
              <div 
                key={item.id} 
                className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-violet-500/20 rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 shadow-sm hover:border-violet-500/40 transition-all group"
              >
                <div className="space-y-1.5 min-w-0">
                  <span className="text-[10px] bg-violet-50 dark:bg-violet-950/60 text-violet-600 dark:text-violet-300 px-2.5 py-0.5 rounded-md font-bold border border-violet-100 dark:border-violet-800/30 inline-block">
                    {item.category}
                  </span>
                  <h3 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 truncate group-hover:text-violet-500 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-black text-violet-600 dark:text-violet-400">
                    {item.price.toLocaleString('fa-IR')} <span className="text-[10px] font-normal text-slate-400">تومان</span>
                  </p>
                </div>

                <button 
                  onClick={() => handleRemoveItem(item.id)}
                  className="text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 p-2.5 rounded-xl transition-all shrink-0"
                  title="حذف از سبد"
                >
                  <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            ))}

            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-xs font-bold text-violet-600 dark:text-violet-400 hover:underline pt-2"
            >
              <ArrowLeft className="w-4 h-4 rotate-180" />
              <span>افزودن پرامپت‌های بیشتر</span>
            </Link>
          </div>

          {/* خلاصه فاکتور و پرداخت */}
          <div className="space-y-4">
            
            {/* کد تخفیف */}
            <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-violet-500/20 rounded-2xl p-4 shadow-sm space-y-3">
              <form onSubmit={handleApplyDiscount} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="کد تخفیف (PROMPTIFY)"
                    value={discountCode}
                    onChange={(e) => {
                      setDiscountCode(e.target.value);
                      if (discountStatus.type) setDiscountStatus({ type: null, message: '' });
                    }}
                    className="w-full bg-slate-50 dark:bg-[#0E0A21] border border-slate-200 dark:border-violet-500/20 rounded-xl pr-9 pl-3 py-2.5 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:border-violet-500 dark:focus:border-violet-500 transition-all placeholder:text-slate-400"
                  />
                </div>
                <button 
                  type="submit" 
                  className="bg-slate-900 hover:bg-slate-800 dark:bg-violet-600 dark:hover:bg-violet-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shrink-0 active:scale-95"
                >
                  اعمال
                </button>
              </form>

              {discountStatus.type && (
                <div className={`flex items-center gap-1.5 text-[11px] font-medium p-2.5 rounded-xl ${
                  discountStatus.type === 'success' 
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/30' 
                    : 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800/30'
                }`}>
                  {discountStatus.type === 'success' ? <Check className="w-3.5 h-3.5 shrink-0" /> : <AlertCircle className="w-3.5 h-3.5 shrink-0" />}
                  <span>{discountStatus.message}</span>
                </div>
              )}
            </div>

            {/* خلاصه حساب */}
            <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-violet-500/20 rounded-2xl p-5 shadow-sm space-y-3.5 text-xs">
              <div className="flex justify-between text-slate-500 dark:text-slate-400">
                <span>جمع کل:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{subtotal.toLocaleString('fa-IR')} تومان</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-bold">
                  <span>تخفیف:</span>
                  <span>-{discountAmount.toLocaleString('fa-IR')} تومان</span>
                </div>
              )}

              <div className="border-t border-slate-100 dark:border-violet-500/10 pt-3.5 flex justify-between text-sm font-black text-slate-900 dark:text-slate-100">
                <span>مبلغ قابل پرداخت:</span>
                <span className="text-violet-600 dark:text-violet-400">{total.toLocaleString('fa-IR')} تومان</span>
              </div>

              <button 
                onClick={() => alert('انتقال به درگاه پرداخت...')}
                className="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold py-3 rounded-xl text-xs sm:text-sm transition-all shadow-lg shadow-violet-600/30 flex items-center justify-center gap-2 mt-2 active:scale-95"
              >
                <CreditCard className="w-4 h-4" />
                <span>پرداخت و دریافت پرامپت‌ها</span>
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}