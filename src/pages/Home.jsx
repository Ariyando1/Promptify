import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PromptCard from '../components/PromptCard';
import { dummyPrompts, dummyCategories } from '../services/mockData';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // فیلتر بر اساس دسته‌بندی و عبارت جستجو
  const filteredPrompts = dummyPrompts.filter((prompt) => {
    const matchesCategory = selectedCategory === 'all' || prompt.category === selectedCategory;
    const matchesSearch =
      prompt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prompt.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div style={styles.pageContainer}>
      {/* ۱. بخش هیرو (Hero Section) */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <span style={styles.heroBadge}>✨ بازارچه پرامپت‌های هوش مصنوعی</span>
          <h1 style={styles.heroTitle}>
            با بهترین پرامپت‌های <span style={{ color: '#818CF8' }}>Promptify</span>، ایده‌هات رو به واقعیت تبدیل کن
          </h1>
          <p style={styles.heroSubtitle}>
            مجموعه‌ای از دستورات حرفه‌ای ChatGPT، Midjourney، Claude و غیره را کشف کنید یا پرامپت‌های خود را ثبت کنید.
          </p>

          {/* باکس جستجو */}
          <div style={styles.searchBox}>
            <input
              type="text"
              placeholder="جستجوی پرامپت (مثلا: لوگو، سئو، عکاسی)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={styles.searchInput}
            />
            <button style={styles.searchBtn}>جستجو</button>
          </div>
        </div>
      </section>

      

      {/* ۳. بخش اصلی کاتالوگ و فیلترها */}
      <section style={styles.catalogSection}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>کاوش در پرامپت‌ها</h2>
          <p style={styles.sectionSubtitle}>مدل هوش مصنوعی مورد نظر خود را انتخاب کنید</p>
        </div>

        {/* فیلتر دسته‌بندی‌ها */}
        <div style={styles.categoryBar}>
          {dummyCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              style={{
                ...styles.categoryBtn,
                backgroundColor: selectedCategory === cat.id ? '#4F46E5' : '#F3F4F6',
                color: selectedCategory === cat.id ? '#fff' : '#374151',
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* شبکه نمایش کارت‌ها */}
        {filteredPrompts.length > 0 ? (
          <div style={styles.grid}>
            {filteredPrompts.map((prompt) => (
              <PromptCard key={prompt.id} prompt={prompt} />
            ))}
          </div>
        ) : (
          <div style={styles.noResults}>
            <p>هیچ پرامپتی با این مشخصات یافت نشد!</p>
          </div>
        )}
      </section>

      {/* ۴. بخش مزایا */}
      <section style={styles.featuresSection}>
        <h2 style={{ ...styles.sectionTitle, textAlign: 'center', marginBottom: '40px' }}>
          چرا Promptify؟
        </h2>
        <div style={styles.featuresGrid}>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>⚡</div>
            <h3>دسترسی فوری</h3>
            <p>بلافاصله پس از خرید، متن کامل پرامپت در اختیار شما قرار می‌گیرد.</p>
          </div>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>🎯</div>
            <h3>تست و تایید شده</h3>
            <p>پرامپت‌های باکیفیت و ساختاریافته برای مدل‌های مختلف AI.</p>
          </div>
          <div style={styles.featureCard}>
            <div style={styles.featureIcon}>💎</div>
            <h3>اشتراک‌گذاری و فروش</h3>
            <p>پرامپت‌های کاربردی خود را ثبت کرده و با دیگران به اشتراک بگذارید.</p>
          </div>
        </div>
      </section>

      {/* ۵. بنر دعوت از فروشندگان */}
      <section style={styles.ctaBanner}>
        <div style={styles.ctaContent}>
          <h2>پرامپت‌های خود را در Promptify به اشتراک بگذارید</h2>
          <p>دستورات هوش مصنوعی خود را ثبت کنید تا دیگران هم از آن استفاده کنند.</p>
        </div>
        <Link to="/create" style={styles.ctaBtn}>
          ثبت پرامپت جدید ←
        </Link>
      </section>
    </div>
  );
}

const styles = {
  pageContainer: {
    direction: 'rtl',
    fontFamily: 'sans-serif',
    backgroundColor: '#FAFAFA',
    color: '#111827',
  },
  hero: {
    backgroundColor: '#0F172A',
    color: '#fff',
    padding: '80px 20px',
    textAlign: 'center',
    display: 'flex',
    justifyContent: 'center',
  },
  heroContent: {
    maxWidth: '800px',
  },
  heroBadge: {
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    color: '#818CF8',
    padding: '6px 16px',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: 'bold',
  },
  heroTitle: {
    fontSize: '36px',
    fontWeight: '800',
    lineHeight: '1.3',
    margin: '20px 0',
  },
  heroSubtitle: {
    color: '#94A3B8',
    fontSize: '16px',
    lineHeight: '1.6',
    marginBottom: '35px',
  },
  searchBox: {
    display: 'flex',
    gap: '10px',
    maxWidth: '550px',
    margin: '0 auto',
    backgroundColor: '#fff',
    padding: '6px',
    borderRadius: '12px',
  },
  searchInput: {
    flex: 1,
    border: 'none',
    padding: '12px 16px',
    fontSize: '14px',
    outline: 'none',
    borderRadius: '8px',
  },
  searchBtn: {
    backgroundColor: '#4F46E5',
    color: '#fff',
    border: 'none',
    padding: '0 24px',
    borderRadius: '8px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  demoNoticeSection: {
    maxWidth: '900px',
    margin: '-30px auto 40px auto',
    backgroundColor: '#fff',
    borderRadius: '16px',
    padding: '20px 30px',
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    boxShadow: '0 10px 25px -5px rgba(0,0,0,0.08)',
    position: 'relative',
    zIndex: 10,
    border: '1px solid #E5E7EB',
  },
  noticeItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
  },
  noticeTitle: {
    fontSize: '15px',
    color: '#111827',
  },
  noticeSub: {
    fontSize: '12px',
    color: '#6B7280',
    marginTop: '4px',
  },
  statDivider: {
    width: '1px',
    height: '35px',
    backgroundColor: '#E5E7EB',
  },
  catalogSection: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 20px',
  },
  sectionHeader: {
    marginBottom: '25px',
  },
  sectionTitle: {
    fontSize: '22px',
    fontWeight: 'bold',
    margin: 0,
  },
  sectionSubtitle: {
    color: '#6B7280',
    fontSize: '14px',
    marginTop: '5px',
  },
  categoryBar: {
    display: 'flex',
    gap: '10px',
    marginBottom: '30px',
    flexWrap: 'wrap',
  },
  categoryBtn: {
    padding: '8px 18px',
    borderRadius: '30px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '13px',
    transition: 'all 0.2s',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '24px',
  },
  noResults: {
    textAlign: 'center',
    padding: '50px',
    color: '#6B7280',
  },
  featuresSection: {
    maxWidth: '1200px',
    margin: '60px auto',
    padding: '0 20px',
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '20px',
  },
  featureCard: {
    backgroundColor: '#fff',
    padding: '30px',
    borderRadius: '12px',
    border: '1px solid #E5E7EB',
    textAlign: 'center',
  },
  featureIcon: {
    fontSize: '32px',
    marginBottom: '15px',
  },
  ctaBanner: {
    maxWidth: '1200px',
    margin: '60px auto 80px auto',
    backgroundColor: '#4F46E5',
    color: '#fff',
    borderRadius: '20px',
    padding: '40px 50px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '20px',
  },
  ctaContent: {
    maxWidth: '600px',
  },
  ctaBtn: {
    backgroundColor: '#fff',
    color: '#4F46E5',
    textDecoration: 'none',
    padding: '14px 28px',
    borderRadius: '10px',
    fontWeight: 'bold',
    fontSize: '15px',
  },
};