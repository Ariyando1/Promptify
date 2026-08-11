import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        {/* برند و لوگوی سایت */}
        <Link to="/" style={styles.logo}>
          Promptify 🚀
        </Link>

        {/* لینک‌ها و دکمه اکشن */}
        <div style={styles.links}>
          <Link to="/" style={styles.link}>صفحه اصلی</Link>
          <Link to="/create" style={styles.createBtn}>
            + ثبت پرامپت جدید
          </Link>
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    backgroundColor: '#fff',
    borderBottom: '1px solid #E5E7EB',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '12px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    direction: 'rtl',
  },
  logo: {
    fontSize: '22px',
    fontWeight: '800',
    color: '#4F46E5',
    textDecoration: 'none',
    letterSpacing: '-0.5px',
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  link: {
    color: '#374151',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '500',
  },
  createBtn: {
    backgroundColor: '#4F46E5',
    color: '#fff',
    textDecoration: 'none',
    padding: '8px 16px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: 'bold',
  },
};