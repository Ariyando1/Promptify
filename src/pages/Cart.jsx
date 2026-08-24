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
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-4 sm:p-6 lg:p-8 dir-rtl bg-[#FAFAFC] dark:bg-[#090710] text-[#0F172A] dark:text-slate-100 transition-colors duration-300">
        <div className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-[#F3E8FF] dark:bg-purple-950/50 rounded-2xl flex items-center justify-center text-[#7C3AED] dark:text-purple-400 mb-4 sm:mb-6 border border-[#E9D5FF] dark:border-purple-800/30 shadow-sm">
          <ShoppingBag className="w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10" />
        </div>
        <h2 className="text-base sm:text-lg lg:text-xl xl:text-2xl font-bold mb-1.5 sm:mb-2 text-[#0F172A] dark:text-white">سبد خرید شما خالی است</h2>
        <p className="text-[#64748B] dark:text-slate-400 text-xs sm:text-sm lg:text-base max-w-xs sm:max-w-md mb-6 sm:mb-8 leading-relaxed">
          می‌توانید برای مشاهده و خرید پرامپت‌های هوش مصنوعی به صفحه اصلی مراجعه کنید.
        </p>
        <Link 
          to="/" 
          className="bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs sm:text-sm font-bold px-5 sm:px-6 lg:px-8 py-2.5 sm:py-3 lg:py-3.5 rounded-xl sm:rounded-2xl transition-all shadow-md active:scale-95"
        >
          مشاهده پرامپت‌ها
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFC] dark:bg-[#090710] text-[#0F172A] dark:text-slate-100 dir-rtl font-sans py-6 sm:py-8 md:py-10 lg:py-12 xl:py-16 px-3 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6 lg:space-y-8">
        
        {/* هدر صفحه */}
        <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-purple-900/20 pb-3 sm:pb-4 lg:pb-5">
          <h1 className="text-base sm:text-xl md:text-2xl lg:text-3xl font-black text-[#0F172A] dark:text-slate-100 flex items-center gap-2 sm:gap-3">
            <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-[#7C3AED]" />
            سبد خرید و تسویه‌حساب
          </h1>
          <span className="text-[11px] sm:text-xs lg:text-sm font-semibold text-[#64748B] dark:text-slate-400 bg-white dark:bg-[#130E2A] px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-lg sm:rounded-xl border border-slate-200/80 dark:border-purple-500/10 shadow-sm">
            {cartItems.length.toLocaleString('fa-IR')} آیتم
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 xl:gap-10">
          
          {/* لیست اقلام سبد */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-3 sm:space-y-4">
            {cartItems.map((item) => (
              <div 
                key={item.id} 
                className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl lg:rounded-3xl p-3.5 sm:p-4 md:p-5 lg:p-6 flex items-center justify-between gap-3 sm:gap-4 shadow-sm hover:border-[#7C3AED] dark:hover:border-purple-500/40 transition-all group"
              >
                <div className="space-y-1 sm:space-y-1.5 min-w-0 flex-1">
                  <span className="text-[10px] sm:text-[11px] bg-[#F3E8FF] dark:bg-purple-950/60 text-[#7C3AED] dark:text-purple-300 px-2 sm:px-2.5 py-0.5 rounded-md sm:rounded-lg font-bold border border-[#E9D5FF] dark:border-purple-800/30 inline-block">
                    {item.category}
                  </span>
                  <h3 className="text-xs sm:text-sm md:text-base font-bold text-[#0F172A] dark:text-slate-200 truncate group-hover:text-[#7C3AED] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm md:text-base font-black text-[#7C3AED] dark:text-purple-400">
                    {item.price.toLocaleString('fa-IR')} <span className="text-[10px] sm:text-xs font-normal text-[#64748B]">تومان</span>
                  </p>
                </div>

                <button 
                  onClick={() => handleRemoveItem(item.id)}
                  className="text-[#64748B] hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 p-2 sm:p-2.5 lg:p-3 rounded-xl transition-all shrink-0"
                  title="حذف از سبد"
                >
                  <Trash2 className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
                </button>
              </div>
            ))}

            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#7C3AED] dark:text-purple-400 hover:underline pt-2"
            >
              <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 rotate-180" />
              <span>افزودن پرامپت‌های بیشتر</span>
            </Link>
          </div>

          {/* خلاصه فاکتور و پرداخت */}
          <div className="lg:col-span-5 xl:col-span-4 space-y-4 sm:space-y-5">
            
            {/* کد تخفیف */}
            <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl lg:rounded-3xl p-3.5 sm:p-4 lg:p-5 shadow-sm space-y-3">
              <form onSubmit={handleApplyDiscount} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
                  <input
                    type="text"
                    placeholder="کد تخفیف (PROMPTIFY)"
                    value={discountCode}
                    onChange={(e) => {
                      setDiscountCode(e.target.value);
                      if (discountStatus.type) setDiscountStatus({ type: null, message: '' });
                    }}
                    className="w-full bg-[#FAFAFC] dark:bg-[#0E0A21] border border-slate-200 dark:border-purple-500/20 rounded-xl pr-9 pl-2.5 py-2 sm:py-2.5 text-xs sm:text-sm text-[#0F172A] dark:text-slate-200 focus:outline-none focus:border-[#7C3AED] dark:focus:border-purple-500 transition-all placeholder:text-[#64748B]"
                  />
                </div>
                <button 
                  type="submit" 
                  className="bg-[#0F172A] hover:bg-slate-800 dark:bg-[#7C3AED] dark:hover:bg-[#6D28D9] text-white text-xs sm:text-sm font-bold px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl transition-all shrink-0 active:scale-95 shadow-sm"
                >
                  اعمال
                </button>
              </form>

              {discountStatus.type && (
                <div className={`flex items-center gap-1.5 text-[11px] sm:text-xs font-medium p-2.5 rounded-xl ${
                  discountStatus.type === 'success' 
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/30' 
                    : 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800/30'
                }`}>
                  {discountStatus.type === 'success' ? <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" /> : <AlertCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />}
                  <span>{discountStatus.message}</span>
                </div>
              )}
            </div>

            {/* خلاصه حساب */}
            <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-5 lg:p-6 shadow-sm space-y-3 sm:space-y-4 text-xs sm:text-sm">
              <div className="flex justify-between text-[#64748B] dark:text-slate-400">
                <span>جمع کل:</span>
                <span className="font-bold text-[#0F172A] dark:text-slate-200">{subtotal.toLocaleString('fa-IR')} تومان</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-bold">
                  <span>تخفیف:</span>
                  <span>-{discountAmount.toLocaleString('fa-IR')} تومان</span>
                </div>
              )}

              <div className="border-t border-slate-100 dark:border-purple-500/10 pt-3 sm:pt-4 flex justify-between text-xs sm:text-sm lg:text-base font-black text-[#0F172A] dark:text-slate-100">
                <span>مبلغ قابل پرداخت:</span>
                <span className="text-[#7C3AED] dark:text-purple-400">{total.toLocaleString('fa-IR')} تومان</span>
              </div>

              <button 
                onClick={() => alert('انتقال به درگاه پرداخت...')}
                className="w-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold py-2.5 sm:py-3 lg:py-3.5 rounded-xl text-xs sm:text-sm lg:text-base transition-all shadow-md shadow-purple-500/10 flex items-center justify-center gap-2 mt-2 active:scale-95"
              >
                <CreditCard className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>پرداخت و دریافت پرامپت‌ها</span>
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}