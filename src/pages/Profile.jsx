// src/pages/Profile.jsx
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, ShoppingBag, Key, Wallet, LogOut, Copy, Check } from 'lucide-react';

export default function Profile() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('orders'); // 'orders' | 'wallet' | 'settings'
  const [copiedId, setCopiedId] = useState(null);

  // داده‌های نمونه خریدهای کاربر
  const purchasedPrompts = [
    {
      id: 'p1',
      title: 'پرامپت تولید مقاله سئو شده',
      category: 'ChatGPT',
      date: '۱۴۰۳/۰۵/۱۸',
      content: 'You are an expert SEO content writer. Create a detailed 2000-word article about...'
    },
    {
      id: 'p2',
      title: 'پرامپت پرتره رئالیستیک',
      category: 'Midjourney',
      date: '۱۴۰۳/۰۵/۱۰',
      content: 'A realistic portrait shot of a cybernetic engineer, 8k resolution, cinematic lighting --ar 16:9'
    }
  ];

  const handleCopyPrompt = (id, content) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dir-rtl font-sans py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* کارت اطلاعات کاربر */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold text-xl">
              <User className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900">{user?.name || 'کاربر پرامپتیفای'}</h1>
              <p className="text-xs text-slate-400 mt-0.5 dir-ltr text-right">{user?.phone || '09120000000'}</p>
            </div>
          </div>

          <button
            onClick={logout}
            className="flex items-center gap-2 text-rose-600 hover:bg-rose-50 px-4 py-2 rounded-xl text-xs font-semibold transition-all border border-rose-100"
          >
            <LogOut className="w-4 h-4" />
            <span>خروج از حساب</span>
          </button>
        </div>

        {/* بخش اصلی و تب‌ها */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* ناوبری تب‌ها */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-slate-200/80 rounded-2xl p-3 shadow-sm space-y-1">
              <button
                onClick={() => setActiveTab('orders')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === 'orders' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>پرامپت‌های خریداری‌شده</span>
              </button>

              <button
                onClick={() => setActiveTab('wallet')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === 'wallet' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Wallet className="w-4 h-4" />
                <span>کیف پول و تراکنش‌ها</span>
              </button>

              <button
                onClick={() => setActiveTab('settings')}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === 'settings' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Key className="w-4 h-4" />
                <span>تنظیمات حساب</span>
              </button>
            </div>
          </div>

          {/* محتوای تب‌ها */}
          <div className="lg:col-span-3">
            
            {/* ۱. کدهای خریداری شده */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <h3 className="text-base font-bold text-slate-900">پرامپت‌های دسترسی‌یافته</h3>
                {purchasedPrompts.map((item) => (
                  <div key={item.id} className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded font-medium">{item.category}</span>
                      <span className="text-xs text-slate-400">{item.date}</span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-800">{item.title}</h4>
                    
                    {/* باکس کپی کد */}
                    <div className="bg-slate-900 text-slate-100 p-3 rounded-xl text-xs font-mono dir-ltr flex items-center justify-between gap-3">
                      <span className="truncate">{item.content}</span>
                      <button
                        onClick={() => handleCopyPrompt(item.id, item.content)}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-lg transition-all shrink-0"
                      >
                        {copiedId === item.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* ۲. کیف پول */}
            {activeTab === 'wallet' && (
              <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-4">
                <h3 className="text-base font-bold text-slate-900">موجودی کیف پول</h3>
                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400">اعتبار فعلی:</span>
                    <p className="text-lg font-bold text-slate-900 mt-0.5">۵۰,۰۰۰ تومان</p>
                  </div>
                  <button className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all">
                    + افزایش اعتبار
                  </button>
                </div>
              </div>
            )}

            {/* ۳. تنظیمات */}
            {activeTab === 'settings' && (
              <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-4 text-xs sm:text-sm">
                <h3 className="text-base font-bold text-slate-900">اطلاعات کاربری</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-slate-600 font-semibold block mb-1">نام و نام خانوادگی</label>
                    <input type="text" defaultValue={user?.name || 'کاربر پرامپتیفای'} className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none" />
                  </div>
                  <div>
                    <label className="text-slate-600 font-semibold block mb-1">شماره همراه</label>
                    <input type="text" defaultValue={user?.phone || '09120000000'} disabled className="w-full bg-slate-100 border border-slate-200 rounded-xl p-3 dir-ltr text-right text-slate-500" />
                  </div>
                  <button className="bg-indigo-600 text-white font-semibold px-6 py-2.5 rounded-xl text-xs transition-all">
                    ذخیره تغییرات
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