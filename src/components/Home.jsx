import React, { useState, useMemo } from "react";
import { Search, Star, ShoppingBag, X, Sparkles, PenTool, Image as ImageIcon, Code2, Briefcase, ChevronLeft, Check, Store } from "lucide-react";

const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap');`;

const CATEGORIES = [
  { id: "all", label: "همه غرفه‌ها", icon: Store },
  { id: "content", label: "نویسندگی و محتوا", icon: PenTool },
  { id: "image", label: "تصویر و میدجرنی", icon: ImageIcon },
  { id: "code", label: "برنامه‌نویسی", icon: Code2 },
  { id: "business", label: "کسب‌وکار", icon: Briefcase },
];

const PROMPTS = [
  { id: 1, cat: "content", title: "کپشن‌نویسی اینستاگرام برای برندهای فروشگاهی", seller: "نگار احمدی", price: 89000, rating: 4.9, sales: 312, desc: "مجموعه‌ای از ۴۰ پرامپت برای تولید کپشن فارسی جذاب و فروش‌محور، مخصوص پیج‌های فروشگاهی و بوتیک." },
  { id: 2, cat: "image", title: "پرتره‌های سینمایی با نور رامبرانت", seller: "آرمین رضایی", price: 129000, rating: 4.8, sales: 501, desc: "پرامپت میدجرنی برای تولید پرتره‌های هنری با نورپردازی سینمایی و بافت فیلم آنالوگ." },
  { id: 3, cat: "code", title: "دستیار ریفکتور کد پایتون", seller: "سارا محمدی", price: 149000, rating: 5.0, sales: 178, desc: "پرامپت ساختاریافته برای بازنویسی و بهینه‌سازی کدهای پایتون با رعایت اصول تمیزنویسی." },
  { id: 4, cat: "business", title: "طرح کسب‌وکار در ۱۰ دقیقه", seller: "کیان توکلی", price: 199000, rating: 4.7, sales: 96, desc: "چارچوب پرامپت برای تولید بیزینس پلن اولیه، تحلیل بازار و مدل درآمدی." },
  { id: 5, cat: "content", title: "مقاله‌نویسی سئو محور فارسی", seller: "نگار احمدی", price: 119000, rating: 4.6, sales: 245, desc: "پرامپت تولید مقاله بهینه برای سئو با ساختار H1 تا H3 و تراکم کلمه کلیدی مناسب." },
  { id: 6, cat: "image", title: "طراحی لوگوی مینیمال هندسی", seller: "لیلا کریمی", price: 99000, rating: 4.9, sales: 420, desc: "پرامپت میدجرنی برای لوگوهای مینیمال با فرم‌های هندسی تمیز، مناسب استارتاپ‌ها." },
  { id: 7, cat: "code", title: "مستندنویسی خودکار API", seller: "امیر حسینی", price: 79000, rating: 4.5, sales: 133, desc: "تبدیل کد به مستندات فنی خوانا با فرمت استاندارد Swagger و مثال‌های کاربردی." },
  { id: 8, cat: "business", title: "ایمیل سرد فروش B2B", seller: "کیان توکلی", price: 69000, rating: 4.8, sales: 289, desc: "قالب پرامپت برای نوشتن ایمیل‌های سرد اثرگذار با نرخ پاسخ بالا." },
  { id: 9, cat: "image", title: "عکاسی محصول استودیویی", seller: "آرمین رضایی", price: 109000, rating: 4.7, sales: 167, desc: "پرامپت برای تولید عکس محصول با نور استودیویی و پس‌زمینه تجاری تمیز." },
];

export function Toman(n) {
  return n.toLocaleString("fa-IR") + " تومان";
}

export default function BazarPrompt() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");
  const [selected, setSelected] = useState(null);
  const [owned, setOwned] = useState([]);
  const [toast, setToast] = useState(null);

  const filtered = useMemo(() => {
    return PROMPTS.filter((p) => {
      const matchCat = cat === "all" || p.cat === cat;
      const matchQuery = p.title.includes(query) || p.seller.includes(query);
      return matchCat && matchQuery;
    });
  }, [query, cat]);

  function buy(p) {
    setOwned((o) => [...o, p.id]);
    setSelected(null);
    setToast(p.title);
    setTimeout(() => setToast(null), 2600);
  }

  return (
    <div style={{ fontFamily: "'Vazirmatn', sans-serif", background: "var(--paper)" }} dir="rtl" className="w-full min-h-full relative">
      <style>{`
        ${FONT_IMPORT}
        :root {
          --paper: #F7F2E7;
          --ink: #17233F;
          --firouzeh: #0E7C7B;
          --firouzeh-deep: #0A5F5E;
          --zaferan: #E2971F;
          --anar: #9C3B3B;
          --slate: #6B6F7B;
          --line: #E3D9C4;
        }
        .display { font-family: 'Vazirmatn', sans-serif; font-weight: 800; }
        .mono-label { font-family: 'Space Grotesk', sans-serif; letter-spacing: 0.04em; }
        .girih-pattern {
          background-image: radial-gradient(circle at 1px 1px, var(--line) 1px, transparent 0);
          background-size: 22px 22px;
        }
        .card-hover { transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease; }
        .card-hover:hover { transform: translateY(-4px); box-shadow: 0 14px 30px -12px rgba(23,35,63,0.25); border-color: var(--firouzeh); }
        .tile-btn { transition: all .2s ease; }
        .scrollbar-none::-webkit-scrollbar { display: none; }
      `}</style>

      {/* Header */}
      <header className="sticky top-0 z-30 border-b" style={{ borderColor: "var(--line)", background: "rgba(247,242,231,0.92)", backdropFilter: "blur(6px)" }}>
        <div className="max-w-6xl mx-auto px-5 py-4 flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "var(--firouzeh)" }}>
              <Sparkles size={18} color="#F7F2E7" />
            </div>
            <span className="display text-xl" style={{ color: "var(--ink)" }}>بازار پرامپت</span>
          </div>
          <div className="flex-1 relative max-w-md mr-auto">
            <Search size={16} className="absolute top-1/2 -translate-y-1/2 right-3" style={{ color: "var(--slate)" }} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="دنبال چه پرامپتی می‌گردی؟"
              className="w-full py-2 pr-9 pl-3 rounded-full text-sm outline-none border"
              style={{ borderColor: "var(--line)", background: "#fff", color: "var(--ink)" }}
            />
          </div>
          <button className="tile-btn flex items-center gap-1.5 text-sm px-4 py-2 rounded-full text-white" style={{ background: "var(--ink)" }}>
            فروشنده شو
          </button>
          <div className="relative">
            <ShoppingBag size={20} style={{ color: "var(--ink)" }} />
            {owned.length > 0 && (
              <span className="absolute -top-2 -left-2 text-[10px] w-4 h-4 rounded-full flex items-center justify-center text-white" style={{ background: "var(--anar)" }}>
                {owned.length}
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 girih-pattern opacity-40" />
        <div className="max-w-6xl mx-auto px-5 pt-16 pb-12 relative text-center">
          <span className="mono-label text-xs px-3 py-1 rounded-full border inline-block mb-5" style={{ borderColor: "var(--firouzeh)", color: "var(--firouzeh-deep)" }}>
            نسخه اولیه — بازار داخلی پرامپت
          </span>
          <h1 className="display leading-[1.25] mb-4" style={{ color: "var(--ink)", fontSize: "clamp(28px, 5vw, 48px)" }}>
            هر غرفه یک مهارت،<br /> هر پرامپت یک میان‌بر.
          </h1>
          <p className="text-base max-w-lg mx-auto mb-8" style={{ color: "var(--slate)" }}>
            پرامپت‌های آماده و تست‌شده رو از سازنده‌های ایرانی بخر، یا مهارت پرامپت‌نویسی خودتو به غرفه‌ای برای فروش تبدیل کن.
          </p>
        </div>
      </section>

      {/* Category stalls */}
      <section className="max-w-6xl mx-auto px-5 mb-8">
        <div className="flex gap-3 overflow-x-auto scrollbar-none pb-1">
          {CATEGORIES.map((c) => {
            const Icon = c.icon;
            const active = cat === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setCat(c.id)}
                className="tile-btn flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm whitespace-nowrap"
                style={{
                  borderColor: active ? "var(--firouzeh)" : "var(--line)",
                  background: active ? "var(--firouzeh)" : "#fff",
                  color: active ? "#fff" : "var(--ink)",
                }}
              >
                <Icon size={15} />
                {c.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Prompt grid */}
      <section className="max-w-6xl mx-auto px-5 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((p) => (
            <div
              key={p.id}
              onClick={() => setSelected(p)}
              className="card-hover cursor-pointer rounded-2xl border p-5 bg-white flex flex-col gap-3"
              style={{ borderColor: "var(--line)" }}
            >
              <div className="flex items-center justify-between">
                <span className="mono-label text-[11px] px-2 py-0.5 rounded-full" style={{ background: "#F1EADC", color: "var(--firouzeh-deep)" }}>
                  {CATEGORIES.find((c) => c.id === p.cat)?.label}
                </span>
                {owned.includes(p.id) && (
                  <span className="flex items-center gap-1 text-[11px]" style={{ color: "var(--firouzeh-deep)" }}>
                    <Check size={12} /> خریداری‌شده
                  </span>
                )}
              </div>
              <h3 className="font-semibold leading-snug" style={{ color: "var(--ink)" }}>{p.title}</h3>
              <p className="text-xs" style={{ color: "var(--slate)" }}>غرفه‌دار: {p.seller}</p>
              <div className="flex items-center gap-1 text-xs" style={{ color: "var(--zaferan)" }}>
                <Star size={13} fill="var(--zaferan)" strokeWidth={0} />
                <span style={{ color: "var(--slate)" }}>{p.rating} ({p.sales} فروش)</span>
              </div>
              <div className="mt-auto pt-2 flex items-center justify-between border-t" style={{ borderColor: "var(--line)" }}>
                <span className="mono-label font-semibold" style={{ color: "var(--ink)" }}>{toman(p.price)}</span>
                <ChevronLeft size={16} style={{ color: "var(--firouzeh)" }} />
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-16" style={{ color: "var(--slate)" }}>
              چیزی پیدا نشد — یه جستجوی دیگه امتحان کن.
            </div>
          )}
        </div>
      </section>

      {/* Detail modal */}
      {selected && (
        <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center p-0 sm:p-6" style={{ background: "rgba(23,35,63,0.55)" }} onClick={() => setSelected(null)}>
          <div onClick={(e) => e.stopPropagation()} className="bg-white w-full sm:max-w-md sm:rounded-2xl rounded-t-2xl p-6 relative" style={{ border: "1px solid var(--line)" }}>
            <button onClick={() => setSelected(null)} className="absolute top-4 left-4" style={{ color: "var(--slate)" }}>
              <X size={18} />
            </button>
            <span className="mono-label text-[11px] px-2 py-0.5 rounded-full" style={{ background: "#F1EADC", color: "var(--firouzeh-deep)" }}>
              {CATEGORIES.find((c) => c.id === selected.cat)?.label}
            </span>
            <h2 className="display text-xl mt-3 mb-1" style={{ color: "var(--ink)" }}>{selected.title}</h2>
            <p className="text-xs mb-4" style={{ color: "var(--slate)" }}>غرفه‌دار: {selected.seller} · {selected.rating} امتیاز · {selected.sales} فروش</p>
            <p className="text-sm leading-7 mb-6" style={{ color: "var(--ink)" }}>{selected.desc}</p>
            <div className="flex items-center justify-between">
              <span className="mono-label text-lg font-bold" style={{ color: "var(--ink)" }}>{toman(selected.price)}</span>
              {owned.includes(selected.id) ? (
                <span className="flex items-center gap-1.5 text-sm px-4 py-2 rounded-full" style={{ color: "var(--firouzeh-deep)", background: "#EAF4F1" }}>
                  <Check size={15} /> قبلاً خریداری شده
                </span>
              ) : (
                <button onClick={() => buy(selected)} className="tile-btn text-sm px-5 py-2.5 rounded-full text-white" style={{ background: "var(--firouzeh)" }}>
                  خرید و دریافت آنی
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 text-sm px-5 py-3 rounded-full text-white" style={{ background: "var(--ink)" }}>
          <Check size={15} color="var(--firouzeh)" />
          خرید موفق — «{toast}» به کتابخانه‌ات اضافه شد
        </div>
      )}
    </div>
  );
}