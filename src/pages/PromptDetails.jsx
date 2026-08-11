import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { dummyPrompts } from '../services/mockData';

export default function PromptDetails() {
  const { id } = useParams();
  
  // پیدا کردن پرامپت مورد نظر از روی ID موجود در URL
  const prompt = dummyPrompts.find((p) => p.id === id);

  // استیت شبیه‌سازی‌شده برای وضعیت خرید کاربر
  const [isPurchased, setIsPurchased] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!prompt) {
    return (
      <div style={{ textAlign: 'center', padding: '50px', direction: 'rtl' }}>
        <h2>پرامپت مورد نظر یافت نشد!</h2>
        <Link to="/">بازگشت به صفحه اصلی</Link>
      </div>
    );
  }

  const isFree = prompt.price === 0;
  // اگر پرامپت رایگان باشد یا کاربر آن را خریده باشد، متن نشان داده می‌شود
  const canViewPrompt = isFree || isPurchased;

  // شبیه‌سازی عملیات خرید
  const handlePurchase = () => {
    // در آینده اینجا به درگاه پرداخت یا API بک‌اند متصل می‌شویم
    const confirmBuy = window.confirm(`آیا از خرید این پرامپت به مبلغ ${prompt.price.toLocaleString('fa-IR')} تومان اطمینان دارید؟`);
    if (confirmBuy) {
      setIsPurchased(true);
      alert('پرداخت موفقیت‌آمیز بود! متن پرامپت برای شما فعال شد.');
    }
  };

  // کپی کردن متن پرامپت در حافظه کاربر
  const handleCopy = () => {
    navigator.clipboard.writeText(prompt.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={styles.container}>
      <Link to="/" style={styles.backBtn}>← بازگشت به لیست پرامپت‌ها</Link>

      <div style={styles.grid}>
        {/* ستون راست: اطلاعات و متن اصلی پرامپت */}
        <div style={styles.mainInfo}>
          <div style={styles.header}>
            <span style={styles.badge}>{prompt.category}</span>
            <h1 style={styles.title}>{prompt.title}</h1>
            <p style={styles.seller}>فروشنده: <strong>{prompt.sellerName}</strong> | امتیاز: ★ {prompt.rating}</p>
          </div>

          <div style={styles.section}>
            <h3>توضیحات</h3>
            <p style={styles.description}>{prompt.description}</p>
          </div>

          {/* بخش حساس: باکس نمایش متن اصلی پرامپت */}
          <div style={styles.promptBoxContainer}>
            <h3>متن اصلی پرامپت</h3>
            {canViewPrompt ? (
              <div style={styles.unlockedBox}>
                <pre style={styles.promptText}>{prompt.content}</pre>
                <button onClick={handleCopy} style={styles.copyBtn}>
                  {copied ? 'کپی شد! ✓' : 'کپی پرامپت'}
                </button>
              </div>
            ) : (
              <div style={styles.lockedBox}>
                <div style={styles.lockIcon}>🔒</div>
                <p>متن کامل پرامپت پس از خرید نمایش داده می‌شود.</p>
              </div>
            )}
          </div>
        </div>

        {/* ستون چپ: کارت خرید و عکس نمونه */}
        <div style={styles.sidebar}>
          {prompt.sampleOutput && (
            <div style={styles.imageCard}>
              <h4>خروجی نمونه هوش مصنوعی</h4>
              <img src={prompt.sampleOutput} alt="Sample Output" style={styles.sampleImg} />
            </div>
          )}

          <div style={styles.buyCard}>
            <div style={styles.priceRow}>
              <span>قیمت:</span>
              <span style={styles.priceText}>
                {isFree ? 'رایگان' : `${prompt.price.toLocaleString('fa-IR')} تومان`}
              </span>
            </div>

            {!canViewPrompt ? (
              <button onClick={handlePurchase} style={styles.buyBtn}>
                خرید و دریافت فوری
              </button>
            ) : (
              <div style={styles.purchasedBadge}>
                {isFree ? 'این پرامپت رایگان است' : 'شما این پرامپت را خریداری کرده‌اید'}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// استایل‌های پایه درون‌خطی
const styles = {
  container: {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '30px 20px',
    direction: 'rtl',
    fontFamily: 'sans-serif',
  },
  backBtn: {
    display: 'inline-block',
    marginBottom: '20px',
    color: '#4F46E5',
    textDecoration: 'none',
    fontWeight: 'bold',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '30px',
  },
  mainInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  badge: {
    backgroundColor: '#E0E7FF',
    color: '#3730A3',
    padding: '4px 10px',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: 'bold',
  },
  title: {
    fontSize: '24px',
    color: '#111827',
    marginTop: '10px',
  },
  seller: {
    color: '#6B7280',
    fontSize: '14px',
  },
  description: {
    color: '#374151',
    lineHeight: '1.7',
  },
  promptBoxContainer: {
    marginTop: '20px',
  },
  lockedBox: {
    backgroundColor: '#F3F4F6',
    border: '2px dashed #D1D5DB',
    borderRadius: '10px',
    padding: '40px',
    textAlign: 'center',
    color: '#6B7280',
  },
  lockIcon: {
    fontSize: '32px',
    marginBottom: '10px',
  },
  unlockedBox: {
    backgroundColor: '#1E293B',
    color: '#F8FAFC',
    padding: '20px',
    borderRadius: '10px',
    position: 'relative',
  },
  promptText: {
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
    fontFamily: 'monospace',
    fontSize: '14px',
    margin: 0,
    direction: 'ltr', // متن پرامپت انگلیسی چپ‌به‌راست باشد
    textAlign: 'left',
  },
  copyBtn: {
    marginTop: '15px',
    backgroundColor: '#10B981',
    color: '#fff',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  sidebar: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  imageCard: {
    backgroundColor: '#fff',
    border: '1px solid #E5E7EB',
    borderRadius: '12px',
    padding: '15px',
  },
  sampleImg: {
    width: '100%',
    borderRadius: '8px',
    marginTop: '10px',
  },
  buyCard: {
    backgroundColor: '#fff',
    border: '1px solid #E5E7EB',
    borderRadius: '12px',
    padding: '20px',
    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
  },
  priceRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    fontSize: '18px',
  },
  priceText: {
    fontWeight: 'bold',
    color: '#10B981',
  },
  buyBtn: {
    width: '100%',
    backgroundColor: '#4F46E5',
    color: '#fff',
    border: 'none',
    padding: '12px',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  purchasedBadge: {
    backgroundColor: '#D1FAE5',
    color: '#065F46',
    padding: '10px',
    borderRadius: '8px',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: '14px',
  },
};