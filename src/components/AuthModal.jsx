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
    if (redirectPath) {
      navigate(redirectPath);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 dir-rtl font-sans">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-xl relative border border-slate-100">
        <button 
          onClick={() => setIsAuthModalOpen(false)}
          className="absolute left-5 top-5 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* سربرگ تب‌ها */}
        <div className="flex border-b border-slate-100 mb-6 pb-2 gap-8">
          <button
            onClick={() => setActiveTab('login')}
            className={`text-base font-bold pb-2 transition-all ${
              activeTab === 'login' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-400'
            }`}
          >
            ورود به حساب
          </button>
          <button
            onClick={() => setActiveTab('register')}
            className={`text-base font-bold pb-2 transition-all ${
              activeTab === 'register' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-400'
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
                <p className="text-xs text-slate-500">شماره موبایل خود را وارد کنید تا کد تأیید ارسال شود.</p>
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-700">شماره موبایل</label>
                  <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5">
                    <Smartphone className="w-4 h-4 text-slate-400 ml-2" />
                    <input
                      type="tel"
                      placeholder="09123456789"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-transparent text-sm focus:outline-none dir-ltr text-right"
                    />
                  </div>
                </div>
                <button
                  onClick={() => setStep(2)}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl text-sm transition-all shadow-sm mt-2"
                >
                  ارسال کد یک‌بار مصرف (OTP)
                </button>
              </>
            ) : (
              <>
                <p className="text-xs text-slate-500">کد ۴ رقمی ارسال شده به {phone} را وارد کنید:</p>
                <input
                  type="text"
                  maxLength="4"
                  placeholder="- - - -"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-center text-lg font-mono tracking-widest focus:outline-none focus:border-indigo-500"
                />
                <button
                  onClick={handleSuccess}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl text-sm transition-all shadow-sm"
                >
                  تأیید و ورود به سیستم
                </button>
                <button onClick={() => setStep(1)} className="w-full text-xs text-slate-400 hover:text-slate-600 mt-2">
                  تغییر شماره موبایل
                </button>
              </>
            )}
          </div>
        ) : (
          /* فرم ثبت نام */
          <form onSubmit={(e) => { e.preventDefault(); handleSuccess(); }} className="space-y-3">
            <input type="text" placeholder="نام و نام خانوادگی" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none" required />
            <input type="tel" placeholder="شماره موبایل" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none dir-ltr text-right" required />
            <input type="password" placeholder="رمز عبور" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none dir-ltr text-right" required />
            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl text-sm transition-all shadow-sm mt-2">
              تکمیل ثبت‌نام
            </button>
          </form>
        )}
      </div>
    </div>
  );
}