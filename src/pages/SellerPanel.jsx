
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
      status: 'pending' // نیازمند تایید ادمین طبق سند UX
    };
    setProducts([newProd, ...products]);
    alert('محصول جدید ثبت شد و در انتظار تایید ادمین قرار گرفت.');
    setActiveTab('products');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dir-rtl font-sans py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* هدر پنل */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200/80 p-6 rounded-2xl shadow-sm">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">پنل فروشندگان پرامپتیفای</h1>
            <p className="text-xs text-slate-500 mt-1">مدیریت محصولات، آمار فروش و درخواست تسویه‌حساب</p>
          </div>
          <Link to="/" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors">
            <ArrowRight className="w-4 h-4" />
            <span>بازگشت به سایت</span>
          </Link>
        </div>

        {/* بدنه اصلی layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* سایدبار دسکتاپ / تب‌های ناوبری */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-slate-200/80 rounded-2xl p-3 shadow-sm space-y-1">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === 'dashboard' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>داشبورد آماری</span>
              </button>

              <button
                onClick={() => setActiveTab('products')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === 'products' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Package className="w-4 h-4" />
                <span>مدیریت محصولات</span>
              </button>

              <button
                onClick={() => setActiveTab('create')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === 'create' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <PlusCircle className="w-4 h-4" />
                <span>افزودن پرامپت جدید</span>
              </button>

              <button
                onClick={() => setActiveTab('payout')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === 'payout' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Wallet className="w-4 h-4" />
                <span>درآمد و برداشت وجه</span>
              </button>
            </div>
          </div>

          {/* محتوای تب‌ها */}
          <div className="lg:col-span-3">
            
            {/* ۱. داشبورد آماری */}
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-sm space-y-2">
                    <div className="flex items-center justify-between text-slate-500">
                      <span className="text-xs font-medium">مجموع درآمد کل</span>
                      <TrendingUp className="w-4 h-4 text-emerald-500" />
                    </div>
                    <p className="text-xl font-bold text-slate-900">۴,۶۲۰,۰۰۰ <span className="text-xs font-normal text-slate-500">تومان</span></p>
                  </div>

                  <div className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-sm space-y-2">
                    <div className="flex items-center justify-between text-slate-500">
                      <span className="text-xs font-medium">تعداد کل فروش</span>
                      <Package className="w-4 h-4 text-indigo-500" />
                    </div>
                    <p className="text-xl font-bold text-slate-900">۳۶ <span className="text-xs font-normal text-slate-500">عدد</span></p>
                  </div>

                  <div className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-sm space-y-2">
                    <div className="flex items-center justify-between text-slate-500">
                      <span className="text-xs font-medium">موجودی قابل برداشت</span>
                      <Wallet className="w-4 h-4 text-violet-500" />
                    </div>
                    <p className="text-xl font-bold text-slate-900">۱,۸۵۰,۰۰۰ <span className="text-xs font-normal text-slate-500">تومان</span></p>
                  </div>
                </div>

                {/* وضعیت آخرین فروش‌ها */}
                <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-4">
                  <h3 className="text-base font-bold text-slate-900">آخرین سفارش‌های دریافتی</h3>
                  <div className="divide-y divide-slate-100 text-xs sm:text-sm">
                    <div className="py-3 flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-slate-800">پرامپت تولید مقاله سئو شده</p>
                        <p className="text-slate-400 text-[11px] mt-0.5">۱۴۰۳/۰۵/۲۰ - ساعت ۱۴:۳۰</p>
                      </div>
                      <span className="text-emerald-600 font-bold">۱۵۰,۰۰۰ تومان</span>
                    </div>
                    <div className="py-3 flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-slate-800">پرامپت پرتره رئالیستیک</p>
                        <p className="text-slate-400 text-[11px] mt-0.5">۱۴۰۳/۰۵/۱۹ - ساعت ۱۰:۱۵</p>
                      </div>
                      <span className="text-emerald-600 font-bold">۸۵,۰۰۰ تومان</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ۲. مدیریت محصولات */}
            {activeTab === 'products' && (
              <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-slate-900">لیست محصولات ثبت شده</h3>
                  <button 
                    onClick={() => setActiveTab('create')} 
                    className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all"
                  >
                    + جدید
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-right text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-slate-100 text-slate-400 font-medium">
                        <th className="py-3 px-2">عنوان پرامپت</th>
                        <th className="py-3 px-2">دسته‌بندی</th>
                        <th className="py-3 px-2">قیمت</th>
                        <th className="py-3 px-2">فروش</th>
                        <th className="py-3 px-2">وضعیت انتشار</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {products.map((p) => (
                        <tr key={p.id}>
                          <td className="py-3 px-2 font-semibold text-slate-800">{p.title}</td>
                          <td className="py-3 px-2"><span className="bg-slate-100 text-slate-600 px-2 py-1 rounded-md text-[11px]">{p.category}</span></td>
                          <td className="py-3 px-2 font-mono">{p.price.toLocaleString('fa-IR')} تومان</td>
                          <td className="py-3 px-2">{p.sales}</td>
                          <td className="py-3 px-2">
                            {p.status === 'approved' ? (
                              <span className="inline-flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md text-[11px] font-medium">
                                <CheckCircle className="w-3 h-3" /> فعال / منتشرشده
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-amber-600 bg-amber-50 px-2 py-1 rounded-md text-[11px] font-medium">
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
              <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-6">
                <div>
                  <h3 className="text-base font-bold text-slate-900">ثبت پرامپت جدید</h3>
                  <p className="text-xs text-slate-500 mt-1">محصول پس از بررسی ادمین در مارکت‌پلیس منتشر می‌شود.</p>
                </div>

                <form onSubmit={handleCreateProduct} className="space-y-4 text-xs sm:text-sm">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700">عنوان پرامپت</label>
                    <input
                      type="text"
                      placeholder="مثال: پرامپت خودکار تولید محتوای لینکدین"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:border-indigo-500"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-semibold text-slate-700">دسته‌بندی (مدل AI)</label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none"
                      >
                        <option value="ChatGPT">ChatGPT</option>
                        <option value="Midjourney">Midjourney</option>
                        <option value="Claude">Claude</option>
                        <option value="DALL-E">DALL-E</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="font-semibold text-slate-700">قیمت (تومان)</label>
                      <input
                        type="number"
                        placeholder="150000"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700">متن اصلی پرامپت (مخفی برای خریدار)</label>
                    <textarea
                      rows="4"
                      placeholder="دستور کامل هوش مصنوعی..."
                      value={formData.content}
                      onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none font-mono dir-ltr text-left"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl text-xs sm:text-sm transition-all shadow-sm"
                  >
                    ارسال برای تایید ادمین
                  </button>
                </form>
              </div>
            )}

            {/* ۴. برداشت وجه */}
            {activeTab === 'payout' && (
              <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-6">
                <div>
                  <h3 className="text-base font-bold text-slate-900">تسویه‌حساب و درآمدهای دریافتی</h3>
                  <p className="text-xs text-slate-500 mt-1">درخواست‌های تسویه طی ۲۴ ساعت کاری واریز می‌شوند.</p>
                </div>

                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-500">موجودی آماده تسویه</p>
                    <p className="text-lg font-bold text-slate-900 mt-0.5">۱,۸۵۰,۰۰۰ تومان</p>
                  </div>
                  <button className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all">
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