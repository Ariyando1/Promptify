// src/pages/Categories.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Image, Code, Sparkles, Layers } from 'lucide-react';

export default function Categories() {
  const categories = [
    { id: 'chatgpt', title: 'ChatGPT', icon: MessageSquare, count: '120+ پرامپت', color: 'bg-emerald-50 text-emerald-600' },
    { id: 'midjourney', title: 'Midjourney', icon: Image, count: '85+ پرامپت', color: 'bg-purple-50 text-purple-600' },
    { id: 'claude', title: 'Claude', icon: Code, count: '45+ پرامپت', color: 'bg-amber-50 text-amber-600' },
    { id: 'dalle', title: 'DALL-E', icon: Sparkles, count: '60+ پرامپت', color: 'bg-blue-50 text-blue-600' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dir-rtl font-sans py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm">
          <h1 className="text-xl font-bold text-slate-900">دسته‌بندی پرامپت‌ها</h1>
          <p className="text-xs text-slate-500 mt-1">مدل هوش مصنوعی مورد نظر خود را انتخاب کنید</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.id}
                to={`/search?category=${cat.id}`}
                className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex items-center gap-4 group"
              >
                <div className={`p-3 rounded-xl ${cat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">
                    {cat.title}
                  </h3>
                  <span className="text-xs text-slate-400 mt-0.5 block">{cat.count}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}