// src/pages/Cart.jsx
import React, { useState } from 'react';
import { Trash2, Tag, Check, CreditCard, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Cart() {
  const [cartItems, setCartItems] = useState([
    { id: '1', title: 'پرامپت تولید مقاله سئو شده', category: 'ChatGPT', price: 150000 },
    { id: '2', title: 'پرامپت پرتره رئالیستیک', category: 'Midjourney', price: 85000 },
  ]);

  const [discountCode, setDiscountCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);

  const subtotal = cartItems.reduce((acc, item) => acc + item.price, 0);
  const total = subtotal - discountAmount;

  const handleApplyDiscount = (e) => {
    e.preventDefault();
    if (discountCode === 'PROMPTIFY') {
      setDiscountAmount(35000);
      alert('کد تخفیف با موفقیت اعمال شد.');
    } else {
      alert('کد تخفیف نامعتبر است.');
    }
  };

  const handleRemoveItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-4 dir-rtl">
        <p className="text-slate-400 text-sm font-medium mb-4">سبد خرید شما در حال حاضر خالی است.</p>
        <Link to="/" className="bg-indigo-600 text-white text-xs font-semibold px-6 py-2.5 rounded-xl">
          مشاهده پرامپت‌ها
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dir-rtl font-sans py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <h1 className="text-xl font-bold text-slate-900">سبد خرید و تسویه‌حساب</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* لیست اقلام سبد */}
          <div className="lg:col-span-2 space-y-3">
            {cartItems.map((item) => (
              <div key={item.id} className="bg-white border border-slate-200/80 rounded-2xl p-4 flex items-center justify-between gap-4 shadow-sm">
                <div>
                  <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded font-medium">{item.category}</span>
                  <h3 className="text-sm font-bold text-slate-800 mt-1">{item.title}</h3>
                  <p className="text-xs font-semibold text-indigo-600 mt-1">{item.price.toLocaleString('fa-IR')} تومان</p>
                </div>
                <button 
                  onClick={() => handleRemoveItem(item.id)}
                  className="text-slate-400 hover:text-rose-500 p-2 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {/* خلاصه فاکتور و پرداخت */}
          <div className="space-y-4">
            
            {/* کد تخفیف */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm">
              <form onSubmit={handleApplyDiscount} className="flex gap-2">
                <input
                  type="text"
                  placeholder="کد تخفیف (مثلا PROMPTIFY)"
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none dir-ltr text-right"
                />
                <button type="submit" className="bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all">
                  اعمال
                </button>
              </form>
            </div>

            {/* خلاصه حساب */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-3 text-xs">
              <div className="flex justify-between text-slate-500">
                <span>جمع کل:</span>
                <span className="font-semibold text-slate-800">{subtotal.toLocaleString('fa-IR')} تومان</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 font-medium">
                  <span>تخفیف:</span>
                  <span>-{discountAmount.toLocaleString('fa-IR')} تومان</span>
                </div>
              )}

              <div className="border-t border-slate-100 pt-3 flex justify-between text-sm font-bold text-slate-900">
                <span>مبلغ قابل پرداخت:</span>
                <span className="text-indigo-600">{total.toLocaleString('fa-IR')} تومان</span>
              </div>

              <button 
                onClick={() => alert('انتقال به درگاه پرداخت...')}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl text-xs sm:text-sm transition-all shadow-sm flex items-center justify-center gap-2 mt-2"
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