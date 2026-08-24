// src/pages/SellerPanel.jsx
import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  PlusCircle, 
  Wallet, 
  ArrowRight, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  UploadCloud,
  DollarSign
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SellerPanel() {
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'products' | 'create' | 'payout'

  // داده‌های نمونه (Mock Data)
  const [products, setProducts] = useState([
    { id: '1', title: 'پرامپت تولید مقاله سئو شده', category: 'ChatGPT', price: 150000, sales: 24, status: 'approved' },
    { id: '2', title: 'پرامپت پرتره رئالیستیک', category: 'Midjourney', price: 85000, sales: 12, status: 'approved' },
    { id: '3', title: 'کدنویسی خودکار React Component', category: 'Claude', price: 200000, sales: 0, status: 'pending' },
  ]);

  const [formData, setFormData] = useState({
    title: '',
    category: 'ChatGPT',
    price: '',
    description: '',
    content: ''
  });

  const handleCreateProduct = (e) => {
    e.preventDefault();
    const newProd = {
      id: String(products.length + 1),
      title: formData.title,
      category: formData.category,
      price: Number(formData.price),
      sales: 0,
      status: 'pending'
    };
    setProducts([newProd, ...products]);
    alert('محصول جدید ثبت شد و در انتظار تایید ادمین قرار گرفت.');
    setActiveTab('products');
  };

  return (
    <div className="min-h-screen bg-[#FAFAFC] dark:bg-[#090710] text-[#0F172A] dark:text-slate-100 dir-rtl font-sans py-6 sm:py-8 md:py-10 lg:py-12 xl:py-16 px-3 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6">
        
        {/* هدر پنل */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 p-4 sm:p-6 rounded-xl sm:rounded-2xl lg:rounded-3xl shadow-sm transition-all">
          <div>
            <h1 className="text-lg sm:text-xl md:text-2xl font-black text-[#0F172A] dark:text-white">پنل فروشندگان پرامپتیفای</h1>
            <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 mt-1 font-medium">مدیریت محصولات، آمار فروش و درخواست تسویه‌حساب</p>
          </div>
          <Link to="/" className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#64748B] hover:text-[#7C3AED] dark:text-slate-400 dark:hover:text-purple-400 transition-colors shrink-0">
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>بازگشت به سایت</span>
          </Link>
        </div>

        {/* بدنه اصلی layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6">
          
          {/* سایدبار / تب‌های ناوبری */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl p-2 sm:p-3 shadow-sm space-y-1 transition-all flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible">
              
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`w-full flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                  activeTab === 'dashboard'
                    ? 'bg-[#7C3AED] text-white shadow-md shadow-purple-500/20'
                    : 'text-[#64748B] dark:text-slate-400 hover:bg-[#FAFAFC] dark:hover:bg-[#0E0A21] hover:text-[#0F172A] dark:hover:text-slate-200'
                }`}
              >
                <LayoutDashboard className="w-4 h-4 shrink-0" />
                <span>داشبورد آماری</span>
              </button>

              <button
                onClick={() => setActiveTab('products')}
                className={`w-full flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                  activeTab === 'products'
                    ? 'bg-[#7C3AED] text-white shadow-md shadow-purple-500/20'
                    : 'text-[#64748B] dark:text-slate-400 hover:bg-[#FAFAFC] dark:hover:bg-[#0E0A21] hover:text-[#0F172A] dark:hover:text-slate-200'
                }`}
              >
                <Package className="w-4 h-4 shrink-0" />
                <span>مدیریت محصولات</span>
              </button>

              <button
                onClick={() => setActiveTab('create')}
                className={`w-full flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                  activeTab === 'create'
                    ? 'bg-[#7C3AED] text-white shadow-md shadow-purple-500/20'
                    : 'text-[#64748B] dark:text-slate-400 hover:bg-[#FAFAFC] dark:hover:bg-[#0E0A21] hover:text-[#0F172A] dark:hover:text-slate-200'
                }`}
              >
                <PlusCircle className="w-4 h-4 shrink-0" />
                <span>افزودن پرامپت جدید</span>
              </button>

              <button
                onClick={() => setActiveTab('payout')}
                className={`w-full flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                  activeTab === 'payout'
                    ? 'bg-[#7C3AED] text-white shadow-md shadow-purple-500/20'
                    : 'text-[#64748B] dark:text-slate-400 hover:bg-[#FAFAFC] dark:hover:bg-[#0E0A21] hover:text-[#0F172A] dark:hover:text-slate-200'
                }`}
              >
                <Wallet className="w-4 h-4 shrink-0" />
                <span>درآمد و برداشت وجه</span>
              </button>

            </div>
          </div>

          {/* محتوای تب‌ها */}
          <div className="lg:col-span-3">
            
            {/* ۱. داشبورد آماری */}
            {activeTab === 'dashboard' && (
              <div className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  
                  <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 p-4 sm:p-5 rounded-xl sm:rounded-2xl shadow-sm space-y-2 transition-all">
                    <div className="flex items-center justify-between text-[#64748B] dark:text-slate-400">
                      <span className="text-xs font-bold">مجموع درآمد کل</span>
                      <TrendingUp className="w-4 h-4 text-emerald-500" />
                    </div>
                    <p className="text-lg sm:text-xl font-black text-[#0F172A] dark:text-white">۴,۶۲۰,۰۰۰ <span className="text-xs font-normal text-[#64748B] dark:text-slate-400">تومان</span></p>
                  </div>

                  <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 p-4 sm:p-5 rounded-xl sm:rounded-2xl shadow-sm space-y-2 transition-all">
                    <div className="flex items-center justify-between text-[#64748B] dark:text-slate-400">
                      <span className="text-xs font-bold">تعداد کل فروش</span>
                      <Package className="w-4 h-4 text-[#7C3AED]" />
                    </div>
                    <p className="text-lg sm:text-xl font-black text-[#0F172A] dark:text-white">۳۶ <span className="text-xs font-normal text-[#64748B] dark:text-slate-400">عدد</span></p>
                  </div>

                  <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 p-4 sm:p-5 rounded-xl sm:rounded-2xl shadow-sm space-y-2 transition-all">
                    <div className="flex items-center justify-between text-[#64748B] dark:text-slate-400">
                      <span className="text-xs font-bold">موجودی قابل برداشت</span>
                      <Wallet className="w-4 h-4 text-purple-400" />
                    </div>
                    <p className="text-lg sm:text-xl font-black text-[#0F172A] dark:text-white">۱,۸۵۰,۰۰۰ <span className="text-xs font-normal text-[#64748B] dark:text-slate-400">تومان</span></p>
                  </div>

                </div>

                {/* وضعیت آخرین فروش‌ها */}
                <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 shadow-sm space-y-4 transition-all">
                  <h3 className="text-sm sm:text-base font-bold text-[#0F172A] dark:text-white">آخرین سفارش‌های دریافتی</h3>
                  <div className="divide-y divide-slate-100 dark:divide-purple-500/10 text-xs sm:text-sm">
                    <div className="py-3 flex items-center justify-between gap-2">
                      <div>
                        <p className="font-bold text-[#0F172A] dark:text-slate-100">پرامپت تولید مقاله سئو شده</p>
                        <p className="text-[#64748B] dark:text-slate-400 text-[11px] mt-0.5">۱۴۰۳/۰۵/۲۰ - ساعت ۱۴:۳۰</p>
                      </div>
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0">۱۵۰,۰۰۰ تومان</span>
                    </div>
                    <div className="py-3 flex items-center justify-between gap-2">
                      <div>
                        <p className="font-bold text-[#0F172A] dark:text-slate-100">پرامپت پرتره رئالیستیک</p>
                        <p className="text-[#64748B] dark:text-slate-400 text-[11px] mt-0.5">۱۴۰۳/۰۵/۱۹ - ساعت ۱۰:۱۵</p>
                      </div>
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0">۸۵,۰۰۰ تومان</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ۲. مدیریت محصولات */}
            {activeTab === 'products' && (
              <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 shadow-sm space-y-4 transition-all">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-bold text-[#0F172A] dark:text-white">لیست محصولات ثبت شده</h3>
                  <button 
                    onClick={() => setActiveTab('create')} 
                    className="bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-bold px-3.5 py-2 rounded-xl transition-all shadow-md shadow-purple-500/20 active:scale-95"
                  >
                    + جدید
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-right text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-slate-100 dark:border-purple-500/10 text-[#64748B] dark:text-slate-400 font-bold">
                        <th className="py-3 px-2">عنوان پرامپت</th>
                        <th className="py-3 px-2">دسته‌بندی</th>
                        <th className="py-3 px-2">قیمت</th>
                        <th className="py-3 px-2">فروش</th>
                        <th className="py-3 px-2">وضعیت انتشار</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-purple-500/10 text-[#0F172A] dark:text-slate-200">
                      {products.map((p) => (
                        <tr key={p.id}>
                          <td className="py-3 px-2 font-bold whitespace-nowrap">{p.title}</td>
                          <td className="py-3 px-2 whitespace-nowrap">
                            <span className="bg-purple-50 dark:bg-purple-950/50 text-[#7C3AED] dark:text-purple-300 px-2 py-0.5 rounded text-[11px] font-bold border border-purple-100 dark:border-purple-800/30">
                              {p.category}
                            </span>
                          </td>
                          <td className="py-3 px-2 font-mono whitespace-nowrap">{p.price.toLocaleString('fa-IR')} تومان</td>
                          <td className="py-3 px-2 whitespace-nowrap">{p.sales}</td>
                          <td className="py-3 px-2 whitespace-nowrap">
                            {p.status === 'approved' ? (
                              <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-900/30 px-2 py-1 rounded-md text-[11px] font-bold">
                                <CheckCircle className="w-3 h-3" /> فعال / منتشرشده
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-900/30 px-2 py-1 rounded-md text-[11px] font-bold">
                                <Clock className="w-3 h-3" /> در انتظار تایید ادمین
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ۳. افزودن پرامپت جدید */}
            {activeTab === 'create' && (
              <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 shadow-sm space-y-6 transition-all">
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#0F172A] dark:text-white">ثبت پرامپت جدید</h3>
                  <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1 font-medium">محصول پس از بررسی ادمین در مارکت‌پلیس منتشر می‌شود.</p>
                </div>

                <form onSubmit={handleCreateProduct} className="space-y-4 text-xs sm:text-sm">
                  <div className="space-y-1.5">
                    <label className="font-bold text-[#0F172A] dark:text-slate-200 block">عنوان پرامپت</label>
                    <input
                      type="text"
                      placeholder="مثال: پرامپت خودکار تولید محتوای لینکدین"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full bg-[#FAFAFC] dark:bg-[#0E0A21] border border-slate-200 dark:border-purple-500/20 rounded-xl p-2.5 sm:p-3 text-[#0F172A] dark:text-slate-200 focus:outline-none focus:border-[#7C3AED] dark:focus:border-purple-500 transition-all placeholder:text-[#64748B]"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="font-bold text-[#0F172A] dark:text-slate-200 block">دسته‌بندی (مدل AI)</label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full bg-[#FAFAFC] dark:bg-[#0E0A21] border border-slate-200 dark:border-purple-500/20 rounded-xl p-2.5 sm:p-3 text-[#0F172A] dark:text-slate-200 focus:outline-none focus:border-[#7C3AED] dark:focus:border-purple-500 transition-all"
                      >
                        <option value="ChatGPT">ChatGPT</option>
                        <option value="Midjourney">Midjourney</option>
                        <option value="Claude">Claude</option>
                        <option value="DALL-E">DALL-E</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="font-bold text-[#0F172A] dark:text-slate-200 block">قیمت (تومان)</label>
                      <input
                        type="number"
                        placeholder="150000"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        className="w-full bg-[#FAFAFC] dark:bg-[#0E0A21] border border-slate-200 dark:border-purple-500/20 rounded-xl p-2.5 sm:p-3 text-[#0F172A] dark:text-slate-200 focus:outline-none focus:border-[#7C3AED] dark:focus:border-purple-500 transition-all placeholder:text-[#64748B]"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-bold text-[#0F172A] dark:text-slate-200 block">متن اصلی پرامپت (مخفی برای خریدار)</label>
                    <textarea
                      rows="4"
                      placeholder="دستور کامل هوش مصنوعی..."
                      value={formData.content}
                      onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                      className="w-full bg-[#FAFAFC] dark:bg-[#0E0A21] border border-slate-200 dark:border-purple-500/20 rounded-xl p-2.5 sm:p-3 text-[#0F172A] dark:text-slate-200 focus:outline-none focus:border-[#7C3AED] dark:focus:border-purple-500 transition-all font-mono dir-ltr text-left placeholder:text-[#64748B]"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold py-3 rounded-xl text-xs sm:text-sm transition-all shadow-md shadow-purple-500/20 active:scale-95"
                  >
                    ارسال برای تایید ادمین
                  </button>
                </form>
              </div>
            )}

            {/* ۴. برداشت وجه */}
            {activeTab === 'payout' && (
              <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 shadow-sm space-y-6 transition-all">
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#0F172A] dark:text-white">تسویه‌حساب و درآمدهای دریافتی</h3>
                  <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1 font-medium">درخواست‌های تسویه طی ۲۴ ساعت کاری واریز می‌شوند.</p>
                </div>

                <div className="bg-[#FAFAFC] dark:bg-[#0E0A21] border border-slate-200 dark:border-purple-500/20 p-4 rounded-xl sm:rounded-2xl flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#64748B] dark:text-slate-400 font-medium">موجودی آماده تسویه</p>
                    <p className="text-lg sm:text-xl font-black text-[#0F172A] dark:text-white mt-0.5">۱,۸۵۰,۰۰۰ <span className="text-xs font-normal text-[#64748B] dark:text-slate-400">تومان</span></p>
                  </div>
                  <button className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold px-5 py-2.5 sm:py-3 rounded-xl transition-all shadow-sm active:scale-95">
                    ثبت درخواست تسویه‌حساب
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}