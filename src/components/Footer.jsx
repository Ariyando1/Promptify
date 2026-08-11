import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer style={styles.footer}>
            <div style={styles.container}>
                {/* ستون اول: درباره برند */}
                <div style={styles.col}>
                    <h3 style={styles.brandTitle}>Promptify 🚀</h3>
                    <p style={styles.brandDesc}>
                        بازارچه تخصصی خرید و فروش پرامپت‌های هوش مصنوعی. بهترین دستورات کاربردی برای ChatGPT، Midjourney، Claude و بیشتر.
                    </p>
                </div>

                {/* ستون دوم: دسترسی سریع */}
                <div style={styles.col}>
                    <h4 style={styles.colTitle}>دسترسی سریع</h4>
                    <ul style={styles.list}>
                        <li><Link to="/" style={styles.link}>صفحه اصلی</Link></li>
                        <li><Link to="/create" style={styles.link}>ثبت پرامپت جدید</Link></li>
                    </ul>
                </div>

                {/* ستون سوم: مدل‌های AI */}
                <div style={styles.col}>
                    <h4 style={styles.colTitle}>مدل‌های هوش مصنوعی</h4>
                    <ul style={styles.list}>
                        <li style={styles.textItem}>ChatGPT</li>
                        <li style={styles.textItem}>Midjourney</li>
                        <li style={styles.textItem}>Claude</li>
                        <li style={styles.textItem}>DALL-E</li>
                    </ul>
                </div>

                {/* ستون چهارم: درباره پروژه */}
                <div style={styles.col}>
                    <h4 style={styles.colTitle}>درباره پروژه</h4>
                    <p style={styles.brandDesc}>
                      پروژه و MVP ورژن اول پرامپتیفای
                    </p>
                </div>
            </div>

            {/* خط کپی‌رایت انتهای فوتر */}
            <div style={styles.bottomBar}>
                <p style={styles.copyright}>
                    © {new Date().getFullYear()} Promptify — طراحی و توسعه برای پروژه تمرینی
                </p>
            </div>
        </footer>
    );
}

const styles = {
    footer: {
        backgroundColor: '#0F172A',
        color: '#94A3B8',
        paddingTop: '50px',
        borderTop: '1px solid #1E293B',
        direction: 'rtl',
        fontFamily: 'sans-serif',
    },
    container: {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 20px 40px 20px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '30px',
    },
    col: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    brandTitle: {
        color: '#fff',
        fontSize: '20px',
        margin: 0,
        fontWeight: '800',
    },
    colTitle: {
        color: '#F8FAFC',
        fontSize: '15px',
        margin: 0,
        fontWeight: 'bold',
    },
    brandDesc: {
        fontSize: '13px',
        lineHeight: '1.7',
        margin: 0,
    },
    list: {
        listStyle: 'none',
        padding: 0,
        margin: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    link: {
        color: '#94A3B8',
        textDecoration: 'none',
        fontSize: '13px',
        transition: 'color 0.2s',
    },
    textItem: {
        fontSize: '13px',
    },
    bottomBar: {
        borderTop: '1px solid #1E293B',
        padding: '20px',
        textAlign: 'center',
    },
    copyright: {
        margin: 0,
        fontSize: '12px',
        color: '#64748B',
    },
};