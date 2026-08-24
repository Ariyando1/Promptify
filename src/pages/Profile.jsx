// src/pages/Profile.jsx
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, ShoppingBag, Key, Wallet, LogOut, Copy, Check, Plus } from 'lucide-react';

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
    <div className="min-h-screen bg-[#FAFAFC] dark:bg-[#090710] text-[#0F172A] dark:text-slate-100 dir-rtl font-sans py-6 sm:py-8 md:py-10 lg:py-12 xl:py-16 px-3 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6 lg:space-y-8">
        
        {/* کارت اطلاعات کاربر */}
        <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 transition-all">
          <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-purple-50 dark:bg-purple-950/40 text-[#7C3AED] dark:text-purple-400 rounded-full flex items-center justify-center font-bold border border-purple-100 dark:border-purple-800/30 shrink-0">
              <User className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-base sm:text-lg lg:text-xl font-black text-[#0F172A] dark:text-white truncate">
                {user?.name || 'کاربر پرامپتیفای'}
              </h1>
              <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 mt-0.5 dir-ltr text-right truncate">
                {user?.phone || '09120000000'}
              </p>
            </div>
          </div>

          <button
            onClick={logout}
            className="w-full sm:w-auto flex items-center justify-center gap-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all border border-rose-200/60 dark:border-rose-900/30 shrink-0 active:scale-95"
          >
            <LogOut className="w-4 h-4" />
            <span>خروج از حساب</span>
          </button>
        </div>

        {/* بخش اصلی و تب‌ها */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8">
          
          {/* ناوبری تب‌ها */}
          <div className="lg:col-span-4 xl:col-span-3">
            <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl lg:rounded-3xl p-2 sm:p-3 shadow-sm space-y-1 transition-all flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible">
              
              <button
                onClick={() => setActiveTab('orders')}
                className={`w-full flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                  activeTab === 'orders'
                    ? 'bg-[#7C3AED] text-white shadow-md shadow-purple-500/20'
                    : 'text-[#64748B] dark:text-slate-400 hover:bg-[#FAFAFC] dark:hover:bg-[#0E0A21] hover:text-[#0F172A] dark:hover:text-slate-200'
                }`}
              >
                <ShoppingBag className="w-4 h-4 shrink-0" />
                <span>پرامپت‌های خریداری‌شده</span>
              </button>

              <button
                onClick={() => setActiveTab('wallet')}
                className={`w-full flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                  activeTab === 'wallet'
                    ? 'bg-[#7C3AED] text-white shadow-md shadow-purple-500/20'
                    : 'text-[#64748B] dark:text-slate-400 hover:bg-[#FAFAFC] dark:hover:bg-[#0E0A21] hover:text-[#0F172A] dark:hover:text-slate-200'
                }`}
              >
                <Wallet className="w-4 h-4 shrink-0" />
                <span>کیف پول و تراکنش‌ها</span>
              </button>

              <button
                onClick={() => setActiveTab('settings')}
                className={`w-full flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                  activeTab === 'settings'
                    ? 'bg-[#7C3AED] text-white shadow-md shadow-purple-500/20'
                    : 'text-[#64748B] dark:text-slate-400 hover:bg-[#FAFAFC] dark:hover:bg-[#0E0A21] hover:text-[#0F172A] dark:hover:text-slate-200'
                }`}
              >
                <Key className="w-4 h-4 shrink-0" />
                <span>تنظیمات حساب</span>
              </button>

            </div>
          </div>

          {/* محتوای تب‌ها */}
          <div className="lg:col-span-8 xl:col-span-9">
            
            {/* ۱. کدهای خریداری شده */}
            {activeTab === 'orders' && (
              <div className="space-y-3 sm:space-y-4">
                <h3 className="text-sm sm:text-base lg:text-lg font-bold text-[#0F172A] dark:text-white px-1">
                  پرامپت‌های دسترسی‌یافته
                </h3>
                
                {purchasedPrompts.map((item) => (
                  <div 
                    key={item.id} 
                    className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-5 lg:p-6 shadow-sm space-y-3 transition-all"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] sm:text-xs bg-purple-50 dark:bg-purple-950/50 text-[#7C3AED] dark:text-purple-300 px-2.5 py-1 rounded-lg font-bold border border-purple-100 dark:border-purple-800/30">
                        {item.category}
                      </span>
                      <span className="text-xs text-[#64748B] dark:text-slate-400">{item.date}</span>
                    </div>

                    <h4 className="text-xs sm:text-sm lg:text-base font-bold text-[#0F172A] dark:text-slate-100">
                      {item.title}
                    </h4>
                    
                    {/* باکس کپی کد */}
                    <div className="bg-[#FAFAFC] dark:bg-[#0E0A21] border border-slate-200 dark:border-purple-500/30 text-[#0F172A] dark:text-emerald-400 p-3 sm:p-4 rounded-xl text-xs font-mono dir-ltr flex items-center justify-between gap-3 overflow-hidden">
                      <span className="truncate flex-1 text-left">{item.content}</span>
                      <button
                        onClick={() => handleCopyPrompt(item.id, item.content)}
                        className="bg-[#7C3AED] hover:bg-[#6D28D9] text-white p-2 rounded-lg transition-all shrink-0 shadow-sm active:scale-95"
                        title="کپی پرامپت"
                      >
                        {copiedId === item.id ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* ۲. کیف پول */}
            {activeTab === 'wallet' && (
              <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-sm space-y-4 transition-all">
                <h3 className="text-sm sm:text-base lg:text-lg font-bold text-[#0F172A] dark:text-white">
                  موجودی کیف پول
                </h3>
                <div className="bg-[#FAFAFC] dark:bg-[#0E0A21] border border-slate-200 dark:border-purple-500/20 p-4 sm:p-6 rounded-xl sm:rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs text-[#64748B] dark:text-slate-400 font-medium">اعتبار فعلی:</span>
                    <p className="text-lg sm:text-xl lg:text-2xl font-black text-[#0F172A] dark:text-white mt-1">
                      ۵۰,۰۰۰ <span className="text-xs font-normal text-[#64748B] dark:text-slate-400">تومان</span>
                    </p>
                  </div>
                  <button className="w-full sm:w-auto bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs sm:text-sm font-bold px-5 py-2.5 sm:py-3 rounded-xl transition-all shadow-md shadow-purple-500/20 flex items-center justify-center gap-1.5 active:scale-95">
                    <Plus className="w-4 h-4" />
                    <span>افزایش اعتبار</span>
                  </button>
                </div>
              </div>
            )}

            {/* ۳. تنظیمات */}
            {activeTab === 'settings' && (
              <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-sm space-y-4 text-xs sm:text-sm transition-all">
                <h3 className="text-sm sm:text-base lg:text-lg font-bold text-[#0F172A] dark:text-white">
                  اطلاعات کاربری
                </h3>
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[#0F172A] dark:text-slate-300 font-bold block">نام و نام خانوادگی</label>
                    <input 
                      type="text" 
                      defaultValue={user?.name || 'کاربر پرامپتیفای'} 
                      className="w-full bg-[#FAFAFC] dark:bg-[#0E0A21] border border-slate-200 dark:border-purple-500/20 rounded-xl p-2.5 sm:p-3 text-[#0F172A] dark:text-slate-200 focus:outline-none focus:border-[#7C3AED] dark:focus:border-purple-500 transition-all placeholder:text-[#64748B]" 
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[#0F172A] dark:text-slate-300 font-bold block">شماره همراه</label>
                    <input 
                      type="text" 
                      defaultValue={user?.phone || '09120000000'} 
                      disabled 
                      className="w-full bg-slate-100 dark:bg-[#090710] border border-slate-200 dark:border-purple-500/10 rounded-xl p-2.5 sm:p-3 dir-ltr text-right text-[#64748B] dark:text-slate-500 cursor-not-allowed" 
                    />
                  </div>
                  <div className="pt-2">
                    <button className="w-full sm:w-auto bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold px-6 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm transition-all shadow-md shadow-purple-500/20 active:scale-95">
                      ذخیره تغییرات
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}