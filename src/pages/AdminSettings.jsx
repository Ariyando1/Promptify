import React, { useState, useEffect } from 'react';
import { Save, Upload, Image as ImageIcon, Settings, CheckCircle, AlertCircle } from 'lucide-react';

const AdminSettings = () => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // فرم تنظیمات سایت
  const [formData, setFormData] = useState({
    siteName: '',
    heroTitle: '',
    heroSubtitle: '',
    footerText: '',
    logoUrl: '',
  });

  const [logoFile, setLogoFile] = useState(null);
  const [previewLogo, setPreviewLogo] = useState('');

  // دریافت تنظیمات فعلی از بک‌اند هنگام لود صفحه
  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await fetch('/api/settings');
      if (response.ok) {
        const data = await response.json();
        setFormData({
          siteName: data.siteName || '',
          heroTitle: data.heroTitle || '',
          heroSubtitle: data.heroSubtitle || '',
          footerText: data.footerText || '',
          logoUrl: data.logoUrl || '',
        });
        setPreviewLogo(data.logoUrl || '');
      }
    } catch (error) {
      console.error('خطا در دریافت تنظیمات:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogoFile(file);
      setPreviewLogo(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const token = localStorage.getItem('token'); // توکن احراز هویت ادمین
      const submitData = new FormData();

      submitData.append('siteName', formData.siteName);
      submitData.append('heroTitle', formData.heroTitle);
      submitData.append('heroSubtitle', formData.heroSubtitle);
      submitData.append('footerText', formData.footerText);
      if (logoFile) {
        submitData.append('logo', logoFile);
      }

      const response = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: submitData,
      });

      if (response.ok) {
        setMessage({ type: 'success', text: 'تنظیمات سایت با موفقیت به‌روزرسانی شد.' });
      } else {
        const errorData = await response.json();
        setMessage({ type: 'error', text: errorData.message || 'خطا در ذخیره تغییرات.' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'ارتباط با سرور برقرار نشد.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 dir-rtl font-sans" dir="rtl">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* هدر صفحه */}
        <div className="flex items-center space-x-3 space-x-reverse border-b border-slate-800 pb-5">
          <div className="p-3 bg-indigo-600/20 text-indigo-400 rounded-xl border border-indigo-500/30">
            <Settings className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">مدیریت محتوا و تنظیمات سایت</h1>
            <p className="text-slate-400 text-sm mt-1">تغییر لوگو، تیترها و متن‌های لندینگ بدون نیاز به تغییر کد</p>
          </div>
        </div>

        {/* پیام وضعیت */}
        {message.text && (
          <div className={`p-4 rounded-xl flex items-center gap-3 border ${
            message.type === 'success' 
              ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-400' 
              : 'bg-rose-950/40 border-rose-500/30 text-rose-400'
          }`}>
            {message.type === 'success' ? <CheckCircle className="w-5 h-5 shrink-0" /> : <AlertCircle className="w-5 h-5 shrink-0" />}
            <span className="text-sm font-medium">{message.text}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* بخش تنظیمات لوگو */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-semibold text-slate-200 flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-indigo-400" />
              تنظیمات لوگوی سایت
            </h2>
            
            <div className="flex flex-col sm:flex-row items-center gap-6 pt-2">
              <div className="w-24 h-24 rounded-2xl border-2 border-dashed border-slate-700 bg-slate-950 flex items-center justify-center overflow-hidden shrink-0">
                {previewLogo ? (
                  <img src={previewLogo} alt="پیش‌نمایش لوگو" className="w-full h-full object-contain p-2" />
                ) : (
                  <span className="text-xs text-slate-500">بدون لوگو</span>
                )}
              </div>

              <div className="space-y-2 w-full">
                <label className="block text-sm text-slate-400">انتخاب لوگوی جدید</label>
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoChange}
                    className="hidden"
                    id="logo-upload"
                  />
                  <label
                    htmlFor="logo-upload"
                    className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium border border-slate-700 transition"
                  >
                    <Upload className="w-4 h-4 text-indigo-400" />
                    آپلود تصویر جدید
                  </label>
                </div>
                <p className="text-xs text-slate-500">فرمت‌های مجاز: PNG, SVG, JPG (حداکثر حجم ۲ مگابایت)</p>
              </div>
            </div>
          </div>

          {/* بخش متن‌های لندینگ */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-5">
            <h2 className="text-lg font-semibold text-slate-200">متن‌های صفحه اصلی (Landing Page)</h2>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">نام سایت</label>
              <input
                type="text"
                name="siteName"
                value={formData.siteName}
                onChange={handleInputChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-indigo-500 transition"
                placeholder="مثلاً: پرامپتیفای"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">تیتر اصلی هیرو (Hero Title)</label>
              <input
                type="text"
                name="heroTitle"
                value={formData.heroTitle}
                onChange={handleInputChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-indigo-500 transition"
                placeholder="عنوان بزرگ بالای صفحه لندینگ"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">توضیحات زیر تیتر (Hero Subtitle)</label>
              <textarea
                name="heroSubtitle"
                rows="3"
                value={formData.heroSubtitle}
                onChange={handleInputChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-indigo-500 transition resize-none"
                placeholder="توضیحات کوتاه زیر عنوان اصلی..."
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">متن فوتر (Footer Text)</label>
              <input
                type="text"
                name="footerText"
                value={formData.footerText}
                onChange={handleInputChange}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:border-indigo-500 transition"
                placeholder="متن کپی‌رایت یا درباره ما در فوتر"
              />
            </div>
          </div>

          {/* دکمه ذخیره */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 text-white rounded-xl font-medium shadow-lg shadow-indigo-600/25 transition cursor-pointer"
            >
              <Save className="w-5 h-5" />
              {loading ? 'در حال ذخیره‌سازی...' : 'ذخیره تغییرات'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default AdminSettings;