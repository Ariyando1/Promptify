import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { dummyCategories, dummyPrompts } from '../services/mockData';

export default function CreatePrompt() {
  const navigate = useNavigate();

  // استیت فرم برای ذخیره مقادیر ورودی
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'ChatGPT',
    price: 0,
    content: '',
    sampleOutput: '',
    sellerName: 'کاربر آزمایشی', // در آینده از Context یا Auth می‌آید
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'price' ? Number(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // اعتبارسنجی ساده
    if (!formData.title || !formData.content || !formData.description) {
      alert('لطفاً تمام فیلدهای ضروری را پر کنید.');
      return;
    }

    // ساخت شیء جدید پرامپت
    const newPrompt = {
      id: String(dummyPrompts.length + 1),
      ...formData,
      rating: 5.0,
      salesCount: 0,
    };

    // در حالت فعلی (Mock) پرامپت جدید را به آرایه اضافه می‌کنیم
    dummyPrompts.unshift(newPrompt);

    alert('پرامپت شما با موفقیت ثبت شد!');
    navigate('/'); // هدایت کاربر به صفحه اصلی برای دیدن پرامپت جدید
  };

  return (
    <div style={styles.container}>
      <Link to="/" style={styles.backBtn}>← انصراف و بازگشت</Link>
      
      <h1 style={styles.heading}>ثبت پرامپت جدید برای فروش</h1>
      <p style={styles.subheading}>اطلاعات پرامپت خود را وارد کنید تا پس از تایید در بازارچه قرار گیرد.</p>

      <form onSubmit={handleSubmit} style={styles.form}>
        {/* عنوان پرامپت */}
        <div style={styles.fieldGroup}>
          <label style={styles.label}>عنوان پرامپت *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="مثلاً: پرامپت طراحی لوگو مینیمال"
            style={styles.input}
            required
          />
        </div>

        {/* مدل هوش مصنوعی */}
        <div style={styles.fieldGroup}>
          <label style={styles.label}>مدل هوش مصنوعی (دسته‌بندی) *</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            style={styles.select}
          >
            {dummyCategories
              .filter((cat) => cat.id !== 'all')
              .map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
          </select>
        </div>

        {/* توضیحات عمومی */}
        <div style={styles.fieldGroup}>
          <label style={styles.label}>توضیحات کوتاه (برای پیش‌نمایش خریدار) *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="کاربرد این پرامپت چیست و چه خروجی به کاربر می‌دهد؟"
            rows="3"
            style={styles.textarea}
            required
          />
        </div>

        {/* متن محرمانه پرامپت */}
        <div style={styles.fieldGroup}>
          <label style={styles.label}>متن اصلی پرامپت (فقط بعد از خرید نمایش داده می‌شود) *</label>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            placeholder="دستور کامل هوش مصنوعی را اینجا بنویسید..."
            rows="5"
            style={{ ...styles.textarea, direction: 'ltr', textAlign: 'left', fontFamily: 'monospace' }}
            required
          />
        </div>

        {/* قیمت */}
        <div style={styles.fieldGroup}>
          <label style={styles.label}>قیمت (تومان) - برای رایگان عدد 0 بگذارید</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            step="5000"
            min="0"
            style={styles.input}
          />
        </div>

        {/* لینک عکس پیش‌نمایش */}
        <div style={styles.fieldGroup}>
          <label style={styles.label}>لینک عکس خروجی نمونه (اختیاری)</label>
          <input
            type="url"
            name="sampleOutput"
            value={formData.sampleOutput}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
            style={{ ...styles.input, direction: 'ltr', textAlign: 'left' }}
          />
        </div>

        <button type="submit" style={styles.submitBtn}>
          انتشار پرامپت
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '700px',
    margin: '0 auto',
    padding: '30px 20px',
    direction: 'rtl',
    fontFamily: 'sans-serif',
  },
  backBtn: {
    color: '#4F46E5',
    textDecoration: 'none',
    fontWeight: 'bold',
  },
  heading: {
    fontSize: '24px',
    color: '#111827',
    marginTop: '15px',
  },
  subheading: {
    color: '#6B7280',
    fontSize: '14px',
    marginBottom: '25px',
  },
  form: {
    backgroundColor: '#fff',
    border: '1px solid #E5E7EB',
    borderRadius: '12px',
    padding: '25px',
    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
  },
  fieldGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  label: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#374151',
  },
  input: {
    padding: '10px 12px',
    borderRadius: '6px',
    border: '1px solid #D1D5DB',
    fontSize: '14px',
  },
  select: {
    padding: '10px 12px',
    borderRadius: '6px',
    border: '1px solid #D1D5DB',
    fontSize: '14px',
    backgroundColor: '#fff',
  },
  textarea: {
    padding: '10px 12px',
    borderRadius: '6px',
    border: '1px solid #D1D5DB',
    fontSize: '14px',
    resize: 'vertical',
  },
  submitBtn: {
    backgroundColor: '#10B981',
    color: '#fff',
    border: 'none',
    padding: '12px',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '10px',
  },
};
