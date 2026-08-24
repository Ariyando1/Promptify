// src/components/AuthModal.jsx
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { X, Smartphone, Mail, Lock, ArrowLeft } from 'lucide-react';

export default function AuthModal() {
  const { isAuthModalOpen, setIsAuthModalOpen, login, redirectPath } = useAuth();
  const [activeTab, setActiveTab] = useState('login'); // 'login' | 'register'
  const [authMethod, setAuthMethod] = useState('otp'); // 'otp' | 'password'
  const [phone, setPhone] = useState('');
  const [step, setStep] = useState(1); // 1: دریافت شماره, 2: دریافت کد OTP
  const navigate = useNavigate();

  if (!isAuthModalOpen) return null;

  const handleSuccess = () => {
    login({ name: 'کاربر پرامپتیفای', phone, role: 'user' });
    setIsAuthModalOpen(false);
    if (redirectPath) {
      navigate(redirectPath);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#090710]/70 dark:bg-[#090710]/85 backdrop-blur-sm p-3 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-24 dir-rtl font-sans transition-all">
      <div className="bg-white dark:bg-[#130E2A] rounded-2xl sm:rounded-3xl max-w-md w-full p-5 sm:p-6 md:p-8 shadow-2xl relative border border-slate-200/80 dark:border-purple-500/20 transition-all">
        
        {/* دکمه بستن */}
        <button 
          onClick={() => setIsAuthModalOpen(false)}
          className="absolute left-4 sm:left-5 top-4 sm:top-5 text-[#64748B] hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-white transition-colors p-1"
        >
          <X className="w-5 h-5" />
        </button>

        {/* سربرگ تب‌ها */}
        <div className="flex border-b border-slate-100 dark:border-purple-500/15 mb-5 sm:mb-6 pb-2 gap-6 sm:gap-8">
          <button
            onClick={() => { setActiveTab('login'); setStep(1); }}
            className={`text-sm sm:text-base font-bold pb-2 transition-all ${
              activeTab === 'login' 
                ? 'text-[#7C3AED] dark:text-purple-400 border-b-2 border-[#7C3AED] dark:border-purple-400' 
                : 'text-[#64748B] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-slate-200'
            }`}
          >
            ورود به حساب
          </button>
          <button
            onClick={() => setActiveTab('register')}
            className={`text-sm sm:text-base font-bold pb-2 transition-all ${
              activeTab === 'register' 
                ? 'text-[#7C3AED] dark:text-purple-400 border-b-2 border-[#7C3AED] dark:border-purple-400' 
                : 'text-[#64748B] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-slate-200'
            }`}
          >
            ثبت‌نام کاربر جدید
          </button>
        </div>

        {/* فرم ورود/ثبت‌نام */}
        {activeTab === 'login' ? (
          <div className="space-y-4">
            {step === 1 ? (
              <>
                <p className="text-xs text-[#64748B] dark:text-slate-400 font-medium">شماره موبایل خود را وارد کنید تا کد تأیید ارسال شود.</p>
                
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#0F172A] dark:text-slate-200">شماره موبایل</label>
                  <div className="flex items-center bg-[#FAFAFC] dark:bg-[#0E0A21] border border-slate-200 dark:border-purple-500/20 rounded-xl px-3 py-2.5 focus-within:border-[#7C3AED] dark:focus-within:border-purple-500 transition-all">
                    <Smartphone className="w-4 h-4 text-[#64748B] dark:text-slate-400 ml-2 shrink-0" />
                    <input
                      type="tel"
                      placeholder="09123456789"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-transparent text-xs sm:text-sm text-[#0F172A] dark:text-slate-100 placeholder:text-[#64748B] focus:outline-none dir-ltr text-right font-medium"
                    />
                  </div>
                </div>

                <button
                  onClick={() => setStep(2)}
                  className="w-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold py-3 rounded-xl text-xs sm:text-sm transition-all shadow-md shadow-purple-500/20 active:scale-95 mt-2"
                >
                  ارسال کد یک‌بار مصرف (OTP)
                </button>
              </>
            ) : (
              <>
                <p className="text-xs text-[#64748B] dark:text-slate-400 font-medium">
                  کد ۴ رقمی ارسال شده به <span className="font-bold text-[#0F172A] dark:text-slate-200 dir-ltr inline-block">{phone}</span> را وارد کنید:
                </p>

                <input
                  type="text"
                  maxLength="4"
                  placeholder="- - - -"
                  className="w-full bg-[#FAFAFC] dark:bg-[#0E0A21] border border-slate-200 dark:border-purple-500/20 rounded-xl p-3 text-center text-base sm:text-lg font-mono tracking-widest text-[#0F172A] dark:text-slate-100 focus:outline-none focus:border-[#7C3AED] dark:focus:border-purple-500 transition-all"
                />

                <button
                  onClick={handleSuccess}
                  className="w-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold py-3 rounded-xl text-xs sm:text-sm transition-all shadow-md shadow-purple-500/20 active:scale-95"
                >
                  تأیید و ورود به سیستم
                </button>

                <button 
                  onClick={() => setStep(1)} 
                  className="w-full text-xs font-bold text-[#64748B] hover:text-[#7C3AED] dark:text-slate-400 dark:hover:text-purple-400 transition-colors mt-2"
                >
                  تغییر شماره موبایل
                </button>
              </>
            )}
          </div>
        ) : (
          /* فرم ثبت نام */
          <form onSubmit={(e) => { e.preventDefault(); handleSuccess(); }} className="space-y-3 sm:space-y-4">
            <div className="space-y-1.5">
              <input 
                type="text" 
                placeholder="نام و نام خانوادگی" 
                className="w-full bg-[#FAFAFC] dark:bg-[#0E0A21] border border-slate-200 dark:border-purple-500/20 rounded-xl p-2.5 sm:p-3 text-xs sm:text-sm text-[#0F172A] dark:text-slate-100 placeholder:text-[#64748B] focus:outline-none focus:border-[#7C3AED] dark:focus:border-purple-500 transition-all" 
                required 
              />
            </div>
            
            <div className="space-y-1.5">
              <input 
                type="tel" 
                placeholder="شماره موبایل" 
                className="w-full bg-[#FAFAFC] dark:bg-[#0E0A21] border border-slate-200 dark:border-purple-500/20 rounded-xl p-2.5 sm:p-3 text-xs sm:text-sm text-[#0F172A] dark:text-slate-100 placeholder:text-[#64748B] focus:outline-none focus:border-[#7C3AED] dark:focus:border-purple-500 transition-all dir-ltr text-right" 
                required 
              />
            </div>

            <div className="space-y-1.5">
              <input 
                type="password" 
                placeholder="رمز عبور" 
                className="w-full bg-[#FAFAFC] dark:bg-[#0E0A21] border border-slate-200 dark:border-purple-500/20 rounded-xl p-2.5 sm:p-3 text-xs sm:text-sm text-[#0F172A] dark:text-slate-100 placeholder:text-[#64748B] focus:outline-none focus:border-[#7C3AED] dark:focus:border-purple-500 transition-all dir-ltr text-right" 
                required 
              />
            </div>

            <button 
              type="submit" 
              className="w-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold py-3 rounded-xl text-xs sm:text-sm transition-all shadow-md shadow-purple-500/20 active:scale-95 mt-2"
            >
              تکمیل ثبت‌نام
            </button>
          </form>
        )}
      </div>
    </div>
  );
}