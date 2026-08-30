// src/pages/CreatePrompt.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, PlusCircle, PenTool, Hash, FileText, Code, DollarSign, Upload, X } from 'lucide-react';
import { dummyCategories, dummyPrompts } from '../services/mockData';

export default function CreatePrompt() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'ChatGPT',
    price: 0,
    content: '',
    sampleOutput: null, // فایل عکس اصلی برای ارسال به سرور
    sellerName: 'کاربر آزمایشی',
  });

  const [imagePreview, setImagePreview] = useState(null); // آدرس URL موقت برای پیش‌نمایش
  const [isDragging, setIsDragging] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'price' ? Number(value) : value,
    }));
  };

  // مدیریت انتخاب فایل عکس
  const handleImageChange = (file) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('لطفاً فقط فایل تصویری (JPG, PNG و...) انتخاب کنید.');
      return;
    }

    setFormData((prev) => ({ ...prev, sampleOutput: file }));
    setImagePreview(URL.createObjectURL(file));
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    handleImageChange(file);
  };

  // Drag and Drop
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleImageChange(file);
  };

  // حذف عکس انتخاب‌شده
  const removeImage = () => {
    setFormData((prev) => ({ ...prev, sampleOutput: null }));
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
      setImagePreview(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title || !formData.content || !formData.description) {
      alert('لطفاً تمام فیلدهای ضروری را پر کنید.');
      return;
    }

    // نکته: اگر فرم را به Backend با FormData ارسال می‌کنید:
    // const payload = new FormData();
    // payload.append('title', formData.title);
    // payload.append('sampleOutput', formData.sampleOutput); // فایل آپلود شده

    const newPrompt = {
      id: String(dummyPrompts.length + 1),
      ...formData,
      sampleOutput: imagePreview || 'https://via.placeholder.com/600x400', // لینک موقت برای دمو
      rating: 5.0,
      salesCount: 0,
    };

    dummyPrompts.unshift(newPrompt);

    alert('پرامپت شما با موفقیت ثبت شد!');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#FAFAFC] dark:bg-[#090710] text-[#0F172A] dark:text-slate-100 dir-rtl font-sans py-6 sm:py-8 md:py-10 lg:py-12 xl:py-16 px-3 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-24 transition-colors duration-300">
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6 lg:space-y-8">
        
        {/* دکمه بازگشت */}
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-[#64748B] hover:text-[#7C3AED] dark:text-slate-400 dark:hover:text-purple-400 text-xs sm:text-sm font-bold transition-colors w-fit"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 rotate-180" />
          <span>انصراف و بازگشت</span>
        </Link>
        
        {/* هدر صفحه */}
        <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-sm transition-all space-y-1.5 sm:space-y-2">
          <h1 className="text-base sm:text-xl md:text-2xl lg:text-3xl font-black text-[#0F172A] dark:text-white flex items-center gap-2 sm:gap-3">
            <PlusCircle className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-[#7C3AED]" />
            ثبت پرامپت جدید برای فروش
          </h1>
          <p className="text-xs sm:text-sm lg:text-base text-[#64748B] dark:text-slate-400">
            اطلاعات پرامپت خود را با دقت وارد کنید تا پس از بررسی در بازارچه منتشر شود.
          </p>
        </div>

        {/* فرم ثبت پرامپت */}
        <div className="bg-white dark:bg-[#130E2A] border border-slate-200/80 dark:border-purple-500/20 rounded-xl sm:rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-sm transition-all">
          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {/* عنوان پرامپت */}
              <div className="space-y-1.5 sm:space-y-2">
                <label className="flex items-center gap-2 font-bold text-xs sm:text-sm text-[#0F172A] dark:text-slate-300">
                  <PenTool className="w-4 h-4 text-[#7C3AED]" />
                  <span>عنوان پرامپت</span>
                  <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="مثلاً: پرامپت طراحی لوگو مینیمال"
                  className="w-full bg-[#FAFAFC] dark:bg-[#0E0A21] border border-slate-200 dark:border-purple-500/20 rounded-xl p-2.5 sm:p-3 text-xs sm:text-sm text-[#0F172A] dark:text-slate-200 focus:outline-none focus:border-[#7C3AED] dark:focus:border-purple-500 transition-all placeholder:text-[#64748B]"
                  required
                />
              </div>

              {/* مدل هوش مصنوعی */}
              <div className="space-y-1.5 sm:space-y-2">
                <label className="flex items-center gap-2 font-bold text-xs sm:text-sm text-[#0F172A] dark:text-slate-300">
                  <Hash className="w-4 h-4 text-[#7C3AED]" />
                  <span>مدل هوش مصنوعی</span>
                  <span className="text-rose-500">*</span>
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full bg-[#FAFAFC] dark:bg-[#0E0A21] border border-slate-200 dark:border-purple-500/20 rounded-xl p-2.5 sm:p-3 text-xs sm:text-sm text-[#0F172A] dark:text-slate-200 focus:outline-none focus:border-[#7C3AED] dark:focus:border-purple-500 transition-all cursor-pointer"
                >
                  {dummyCategories
                    .filter((cat) => cat.id !== 'all')
                    .map((cat) => (
                      <option key={cat.id} value={cat.id} className="bg-white dark:bg-[#130E2A]">
                        {cat.label}
                      </option>
                    ))}
                </select>
              </div>
            </div>

            {/* توضیحات عمومی */}
            <div className="space-y-1.5 sm:space-y-2">
              <label className="flex items-center gap-2 font-bold text-xs sm:text-sm text-[#0F172A] dark:text-slate-300">
                <FileText className="w-4 h-4 text-[#7C3AED]" />
                <span>توضیحات کوتاه (برای پیش‌نمایش خریدار)</span>
                <span className="text-rose-500">*</span>
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="کاربرد این پرامپت چیست و چه خروجی به کاربر می‌دهد؟"
                rows="3"
                className="w-full bg-[#FAFAFC] dark:bg-[#0E0A21] border border-slate-200 dark:border-purple-500/20 rounded-xl p-2.5 sm:p-3 text-xs sm:text-sm text-[#0F172A] dark:text-slate-200 focus:outline-none focus:border-[#7C3AED] dark:focus:border-purple-500 transition-all placeholder:text-[#64748B] resize-y"
                required
              />
            </div>

            {/* متن محرمانه پرامپت */}
            <div className="space-y-1.5 sm:space-y-2">
              <label className="flex items-center gap-2 font-bold text-xs sm:text-sm text-[#0F172A] dark:text-slate-300">
                <Code className="w-4 h-4 text-emerald-500" />
                <span>متن اصلی پرامپت (فقط بعد از خرید نمایش داده می‌شود)</span>
                <span className="text-rose-500">*</span>
              </label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                placeholder="دستور کامل هوش مصنوعی را اینجا بنویسید..."
                rows="6"
                className="w-full bg-[#FAFAFC] dark:bg-[#090710] border border-slate-200 dark:border-purple-500/30 rounded-xl p-3 sm:p-4 text-xs sm:text-sm text-[#0F172A] dark:text-emerald-400 focus:outline-none focus:border-emerald-500 dark:focus:border-emerald-500 transition-all placeholder:text-[#64748B] dir-ltr text-left font-mono"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 border-t border-slate-100 dark:border-purple-500/10 pt-5 sm:pt-6">
              {/* قیمت */}
              <div className="space-y-1.5 sm:space-y-2">
                <label className="flex items-center gap-2 font-bold text-xs sm:text-sm text-[#0F172A] dark:text-slate-300">
                  <DollarSign className="w-4 h-4 text-[#7C3AED]" />
                  <span>قیمت (تومان) - رایگان = 0</span>
                </label>
                <div className="relative">
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    step="5000"
                    min="0"
                    className="w-full bg-[#FAFAFC] dark:bg-[#0E0A21] border border-slate-200 dark:border-purple-500/20 rounded-xl p-2.5 sm:p-3 pr-16 text-xs sm:text-sm text-[#0F172A] dark:text-slate-200 focus:outline-none focus:border-[#7C3AED] dark:focus:border-purple-500 transition-all font-bold"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] sm:text-xs text-[#64748B]">تومان</span>
                </div>
              </div>

              {/* آپلود تصویر دمو (جایگزین لینک URL) */}
              <div className="space-y-1.5 sm:space-y-2">
                <label className="flex items-center gap-2 font-bold text-xs sm:text-sm text-[#0F172A] dark:text-slate-300">
                  <Upload className="w-4 h-4 text-[#7C3AED]" />
                  <span>تصویر خروجی نمونه (اختیاری)</span>
                </label>

                {imagePreview ? (
                  /* باکس پیش‌نمایش تصویر */
                  <div className="relative rounded-xl overflow-hidden border border-purple-500/30 group max-h-48 bg-[#0E0A21] flex items-center justify-center">
                    <img
                      src={imagePreview}
                      alt="پیش‌نمایش خروجی"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <button
                      type="button"
                      onClick={removeImage}
                      className="absolute top-2 left-2 bg-rose-500/80 hover:bg-rose-600 text-white p-1.5 rounded-lg transition-all backdrop-blur-sm shadow-md"
                      title="حذف تصویر"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  /* باکس آپلود Drag & Drop */
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`relative border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-all ${
                      isDragging
                        ? 'border-[#7C3AED] bg-purple-500/10'
                        : 'border-slate-300 dark:border-purple-500/20 hover:border-[#7C3AED] dark:hover:border-purple-500/50 bg-[#FAFAFC] dark:bg-[#0E0A21]'
                    }`}
                  >
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileSelect}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <div className="flex flex-col items-center justify-center gap-1.5 pointer-events-none py-1">
                      <Upload className="w-6 h-6 text-[#7C3AED]" />
                      <span className="text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-slate-300">
                        تصویر را کشیده و اینجا رها کنید یا کلیک کنید
                      </span>
                      <span className="text-[10px] sm:text-xs text-[#64748B]">
                        فرمت‌های مجاز: PNG، JPG، WEBP
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-2 sm:pt-4">
              <button 
                type="submit" 
                className="w-full sm:w-auto bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl text-xs sm:text-sm transition-all shadow-md shadow-purple-500/20 active:scale-95 flex items-center justify-center gap-2"
              >
                <PlusCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>انتشار پرامپت در بازارچه</span>
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}