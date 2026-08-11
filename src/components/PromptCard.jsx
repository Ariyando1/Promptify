import React from 'react';
import { Link } from 'react-router-dom';

export default function PromptCard({ prompt }) {
  const isFree = prompt.price === 0;

  return (
    <div style={styles.card}>
      {/* بخش تصویر پیش‌نمایش یا کاور متنی */}
      <div style={styles.imageContainer}>
        {prompt.sampleOutput ? (
          <img src={prompt.sampleOutput} alt={prompt.title} style={styles.image} />
        ) : (
          <div style={styles.placeholderImage}>
            <span>{prompt.category}</span>
          </div>
        )}
        <span style={styles.badge}>{prompt.category}</span>
      </div>

      {/* محتوای کارت */}
      <div style={styles.content}>
        <h3 style={styles.title}>{prompt.title}</h3>
        <p style={styles.description}>{prompt.description}</p>

        <div style={styles.sellerInfo}>
          <span>فروشنده: {prompt.sellerName}</span>
          <span>★ {prompt.rating} ({prompt.salesCount})</span>
        </div>

        <div style={styles.footer}>
          <div style={styles.priceTag}>
            {isFree ? (
              <span style={{ color: '#10B981', fontWeight: 'bold' }}>رایگان</span>
            ) : (
              <span>{prompt.price.toLocaleString('fa-IR')} تومان</span>
            )}
          </div>
          
          <Link to={`/prompt/${prompt.id}`} style={styles.button}>
            مشاهده و خرید
          </Link>
        </div>
      </div>
    </div>
  );
}

// استایل‌های پایه درون‌خطی (Inline Styles) برای نمونه - می‌توانید بعداً به Tailwind یا CSS تبدیل کنید
const styles = {
  card: {
    border: '1px solid #E5E7EB',
    borderRadius: '12px',
    overflow: 'hidden',
    backgroundColor: '#fff',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    transition: 'transform 0.2s',
    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
  },
  imageContainer: {
    position: 'relative',
    height: '180px',
    backgroundColor: '#F3F4F6',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  placeholderImage: {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#9CA3AF',
    fontWeight: 'bold',
    fontSize: '18px',
  },
  badge: {
    position: 'absolute',
    top: '10px',
    right: '10px',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    color: '#fff',
    padding: '4px 8px',
    borderRadius: '6px',
    fontSize: '12px',
  },
  content: {
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    flexGrow: 1,
  },
  title: {
    fontSize: '16px',
    fontWeight: 'bold',
    margin: 0,
    color: '#1F2937',
    lineHeight: '1.4',
  },
  description: {
    fontSize: '13px',
    color: '#6B7280',
    margin: 0,
    lineHeight: '1.5',
  },
  sellerInfo: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '12px',
    color: '#9CA3AF',
    marginTop: 'auto',
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '12px',
    borderTop: '1px solid #F3F4F6',
  },
  priceTag: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#111827',
  },
  button: {
    backgroundColor: '#4F46E5',
    color: '#fff',
    textDecoration: 'none',
    padding: '6px 12px',
    borderRadius: '6px',
    fontSize: '13px',
  },
};