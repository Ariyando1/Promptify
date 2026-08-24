// src/components/MobileBottomNav.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Grid, Search, ShoppingBag, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function MobileBottomNav() {
  const location = useLocation();
  const { requireAuth } = useAuth();

  const navItems = [
    { label: 'خانه', path: '/', icon: Home, requiresAuth: false },
    { label: 'دسته‌بندی', path: '/categories', icon: Grid, requiresAuth: false },
    { label: 'سرچ', path: '/search', icon: Search, requiresAuth: false },
    { label: 'سبد خرید', path: '/cart', icon: ShoppingBag, requiresAuth: true },
    { label: 'پروفایل', path: '/profile', icon: User, requiresAuth: true },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[#FAFAFC]/90 dark:bg-[#090710]/90 backdrop-blur-md border-t border-slate-200/80 dark:border-purple-500/20 px-3 xs:px-4 py-2 sm:py-2.5 z-40 dir-rtl transition-colors duration-300">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={(e) => {
                if (item.requiresAuth) {
                  const allowed = requireAuth(item.path);
                  if (!allowed) e.preventDefault();
                }
              }}
              className={`flex flex-col items-center gap-1 transition-all py-1 px-2 rounded-xl active:scale-95 ${
                isActive
                  ? 'text-[#7C3AED] dark:text-purple-400 font-extrabold'
                  : 'text-[#64748B] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-slate-200 font-medium'
              }`}
            >
              <Icon className={`w-5 h-5 transition-transform ${isActive ? 'scale-110' : ''}`} />
              <span className="text-[10px] xs:text-[11px] tracking-tight">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}