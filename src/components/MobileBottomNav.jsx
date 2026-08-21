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
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-200/80 px-4 py-2 z-40 dir-rtl">
      <div className="flex items-center justify-around">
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
              className={`flex flex-col items-center gap-1 transition-all ${
                isActive ? 'text-indigo-600 font-bold' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px]">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}