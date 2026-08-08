import React, { useState, useMemo } from "react";
import {
  Search, Star, ShoppingBag, X, Sparkles, PenTool, Image as ImageIcon, Code2, Briefcase,
  ChevronLeft, Check, Store, Phone, ShieldCheck, Plus, TrendingUp, Package, Wallet, LogOut,
  Trash2, User, Library
} from "lucide-react";

const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap');`;

const CATEGORIES = [
  { id: "all", label: "همه غرفه‌ها", icon: Store },
  { id: "content", label: "نویسندگی و محتوا", icon: PenTool },
  { id: "image", label: "تصویر و میدجرنی", icon: ImageIcon },
  { id: "code", label: "برنامه‌نویسی", icon: Code2 },
  { id: "business", label: "کسب‌وکار", icon: Briefcase },
];

const SELLER_NAME = "شما (غرفه‌دار)";

const INITIAL_PROMPTS = [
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

function toman(n) {
  return n.toLocaleString("fa-IR") + " تومان";
}

const Style = () => (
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
    .girih-pattern { background-image: radial-gradient(circle at 1px 1px, var(--line) 1px, transparent 0); background-size: 22px 22px; }
    .card-hover { transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease; }
    .card-hover:hover { transform: translateY(-4px); box-shadow: 0 14px 30px -12px rgba(23,35,63,0.25); border-color: var(--firouzeh); }
    .tile-btn { transition: all .2s ease; }
    .tile-btn:active { transform: scale(0.97); }
    .scrollbar-none::-webkit-scrollbar { display: none; }
    input, textarea, select { font-family: 'Vazirmatn', sans-serif; }
    input:focus, textarea:focus, select:focus { outline: 2px solid var(--firouzeh); outline-offset: 1px; }
  `}</style>
);

function Header({ view, setView, cartCount, loggedIn, userName, logout }) {
  const NavBtn = ({ id, label }) => (
    <button
      onClick={() => setView(id)}
      className="text-sm px-3 py-1.5 rounded-full tile-btn"
      style={{
        color: view === id ? "#fff" : "var(--ink)",
        background: view === id ? "var(--ink)" : "transparent",
      }}
    >
      {label}
    </button>
  );
  return (
    <header className="sticky top-0 z-30 border-b" style={{ borderColor: "var(--line)", background: "rgba(247,242,231,0.92)", backdropFilter: "blur(6px)" }}>
      <div className="max-w-6xl mx-auto px-5 py-3.5 flex items-center gap-3 flex-wrap">
        <button onClick={() => setView("market")} className="flex items-center gap-2 shrink-0">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "var(--firouzeh)" }}>
            <Sparkles size={18} color="#F7F2E7" />
          </div>
          <span className="display text-lg" style={{ color: "var(--ink)" }}>پرامپتیفای</span>
        </button>

        <nav className="flex items-center gap-1 mr-auto">
          <NavBtn id="market" label="خانه" />
          <NavBtn id="seller" label="پنل فروشنده" />
          <NavBtn id="profile" label="کتابخانه من" />
        </nav>

        <div className="flex items-center gap-3">
          <div className="relative">
            <ShoppingBag size={19} style={{ color: "var(--ink)" }} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -left-2 text-[10px] w-4 h-4 rounded-full flex items-center justify-center text-white" style={{ background: "var(--anar)" }}>
                {cartCount}
              </span>
            )}
          </div>
          {loggedIn ? (
            <button onClick={logout} className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full border" style={{ borderColor: "var(--line)", color: "var(--ink)" }}>
              <User size={14} /> {userName} <LogOut size={13} style={{ color: "var(--slate)" }} />
            </button>
          ) : (
            <button onClick={() => setView("auth")} className="tile-btn text-sm px-4 py-2 rounded-full text-white" style={{ background: "var(--ink)" }}>
              ورود / ثبت‌نام
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

function MarketView({ prompts, owned, setSelected }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");

  const filtered = useMemo(() => {
    return prompts.filter((p) => {
      const matchCat = cat === "all" || p.cat === cat;
      const matchQuery = p.title.includes(query) || p.seller.includes(query);
      return matchCat && matchQuery;
    });
  }, [query, cat, prompts]);

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 girih-pattern opacity-40" />
        <div className="max-w-6xl mx-auto px-5 pt-14 pb-10 relative text-center">
          <span className="mono-label text-xs px-3 py-1 rounded-full border inline-block mb-5" style={{ borderColor: "var(--firouzeh)", color: "var(--firouzeh-deep)" }}>
            پرامپتیفای — بازار داخلی پرامپت
          </span>
          <h1 className="display leading-[1.25] mb-4" style={{ color: "var(--ink)", fontSize: "clamp(26px, 5vw, 44px)" }}>
            هر غرفه یک مهارت،<br /> هر پرامپت یک میان‌بر.
          </h1>
          <p className="text-base max-w-lg mx-auto mb-2" style={{ color: "var(--slate)" }}>
            پرامپت‌های آماده و تست‌شده رو از سازنده‌های ایرانی بخر، یا مهارت پرامپت‌نویسی خودتو به غرفه‌ای برای فروش تبدیل کن.
          </p>
          <div className="relative max-w-md mx-auto mt-6">
            <Search size={16} className="absolute top-1/2 -translate-y-1/2 right-3" style={{ color: "var(--slate)" }} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="دنبال چه پرامپتی می‌گردی؟"
              className="w-full py-2.5 pr-9 pl-3 rounded-full text-sm border"
              style={{ borderColor: "var(--line)", background: "#fff", color: "var(--ink)" }}
            />
          </div>
        </div>
      </section>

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
                style={{ borderColor: active ? "var(--firouzeh)" : "var(--line)", background: active ? "var(--firouzeh)" : "#fff", color: active ? "#fff" : "var(--ink)" }}
              >
                <Icon size={15} />
                {c.label}
              </button>
            );
          })}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((p) => (
            <div key={p.id} onClick={() => setSelected(p)} className="card-hover cursor-pointer rounded-2xl border p-5 bg-white flex flex-col gap-3" style={{ borderColor: "var(--line)" }}>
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
                <span style={{ color: "var(--slate)" }}>{p.rating} ({p.sales.toLocaleString("fa-IR")} فروش)</span>
              </div>
              <div className="mt-auto pt-2 flex items-center justify-between border-t" style={{ borderColor: "var(--line)" }}>
                <span className="mono-label font-semibold" style={{ color: "var(--ink)" }}>{toman(p.price)}</span>
                <ChevronLeft size={16} style={{ color: "var(--firouzeh)" }} />
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-16" style={{ color: "var(--slate)" }}>چیزی پیدا نشد — یه جستجوی دیگه امتحان کن.</div>
          )}
        </div>
      </section>
    </>
  );
}

function AuthView({ onSuccess }) {
  const [step, setStep] = useState("phone");
  const [mode, setMode] = useState("login");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [name, setName] = useState("");

  return (
    <section className="max-w-sm mx-auto px-5 py-20">
      <div className="text-center mb-8">
        <div className="w-12 h-12 rounded-xl mx-auto flex items-center justify-center mb-4" style={{ background: "var(--firouzeh)" }}>
          <ShieldCheck size={22} color="#F7F2E7" />
        </div>
        <h2 className="display text-2xl mb-1" style={{ color: "var(--ink)" }}>{mode === "login" ? "ورود به پرامپتیفای" : "ساخت حساب کاربری"}</h2>
        <p className="text-sm" style={{ color: "var(--slate)" }}>با شماره موبایلت وارد شو، سریع و بدون رمز عبور.</p>
      </div>

      <div className="bg-white rounded-2xl border p-6" style={{ borderColor: "var(--line)" }}>
        {step === "phone" && (
          <div className="flex flex-col gap-4">
            {mode === "signup" && (
              <div>
                <label className="text-xs mb-1.5 block" style={{ color: "var(--slate)" }}>نام و نام خانوادگی</label>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="مثلاً نگار احمدی" className="w-full py-2.5 px-3 rounded-lg text-sm border" style={{ borderColor: "var(--line)" }} />
              </div>
            )}
            <div>
              <label className="text-xs mb-1.5 block" style={{ color: "var(--slate)" }}>شماره موبایل</label>
              <div className="relative">
                <Phone size={15} className="absolute top-1/2 -translate-y-1/2 right-3" style={{ color: "var(--slate)" }} />
                <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="۰۹۱۲۳۴۵۶۷۸۹" className="w-full py-2.5 pr-9 pl-3 rounded-lg text-sm border" style={{ borderColor: "var(--line)" }} />
              </div>
            </div>
            <button
              onClick={() => phone.length >= 10 && setStep("code")}
              className="tile-btn w-full py-2.5 rounded-full text-sm text-white mt-1"
              style={{ background: "var(--firouzeh)" }}
            >
              دریافت کد تایید
            </button>
          </div>
        )}

        {step === "code" && (
          <div className="flex flex-col gap-4">
            <p className="text-xs" style={{ color: "var(--slate)" }}>کد ۴ رقمی ارسال‌شده به {phone} رو وارد کن (برای دمو: هر عددی).</p>
            <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="- - - -" maxLength={4} className="w-full py-2.5 px-3 rounded-lg text-center text-lg tracking-[0.5em] border" style={{ borderColor: "var(--line)" }} />
            <button
              onClick={() => onSuccess(name || "کاربر بازار")}
              className="tile-btn w-full py-2.5 rounded-full text-sm text-white"
              style={{ background: "var(--firouzeh)" }}
            >
              تایید و ورود
            </button>
          </div>
        )}

        <p className="text-xs text-center mt-5" style={{ color: "var(--slate)" }}>
          {mode === "login" ? "حساب نداری؟" : "قبلاً ثبت‌نام کردی؟"}{" "}
          <button onClick={() => { setMode(mode === "login" ? "signup" : "login"); setStep("phone"); }} style={{ color: "var(--firouzeh-deep)" }} className="font-semibold">
            {mode === "login" ? "بساز" : "وارد شو"}
          </button>
        </p>
      </div>
    </section>
  );
}

function SellerView({ myPrompts, addPrompt, removePrompt, loggedIn, setView }) {
  const [form, setForm] = useState({ title: "", cat: "content", price: "", desc: "" });
  const totalRevenue = myPrompts.reduce((s, p) => s + p.price * p.sales, 0);
  const totalSales = myPrompts.reduce((s, p) => s + p.sales, 0);

  if (!loggedIn) {
    return (
      <section className="max-w-md mx-auto px-5 py-24 text-center">
        <Store size={28} className="mx-auto mb-4" style={{ color: "var(--firouzeh)" }} />
        <h2 className="display text-xl mb-2" style={{ color: "var(--ink)" }}>اول وارد شو</h2>
        <p className="text-sm mb-6" style={{ color: "var(--slate)" }}>برای باز کردن غرفه و فروش پرامپت باید وارد حسابت بشی.</p>
        <button onClick={() => setView("auth")} className="tile-btn text-sm px-5 py-2.5 rounded-full text-white" style={{ background: "var(--ink)" }}>ورود / ثبت‌نام</button>
      </section>
    );
  }

  function submit(e) {
    e.preventDefault();
    if (!form.title || !form.price) return;
    addPrompt({ title: form.title, cat: form.cat, price: Number(form.price), desc: form.desc || "بدون توضیحات." });
    setForm({ title: "", cat: "content", price: "", desc: "" });
  }

  return (
    <section className="max-w-4xl mx-auto px-5 py-10">
      <h2 className="display text-2xl mb-1" style={{ color: "var(--ink)" }}>پنل غرفه‌دار</h2>
      <p className="text-sm mb-6" style={{ color: "var(--slate)" }}>پرامپت‌های خودتو مدیریت کن و عملکردشونو ببین.</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          { icon: Wallet, label: "درآمد کل", value: toman(totalRevenue) },
          { icon: TrendingUp, label: "فروش کل", value: totalSales.toLocaleString("fa-IR") + " عدد" },
          { icon: Package, label: "پرامپت‌های فعال", value: myPrompts.length.toLocaleString("fa-IR") },
        ].map((s, i) => (
          <div key={i} className="bg-white rounded-2xl border p-4 flex items-center gap-3" style={{ borderColor: "var(--line)" }}>
            <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: "#F1EADC" }}>
              <s.icon size={17} style={{ color: "var(--firouzeh-deep)" }} />
            </div>
            <div>
              <div className="text-[11px]" style={{ color: "var(--slate)" }}>{s.label}</div>
              <div className="font-semibold text-sm" style={{ color: "var(--ink)" }}>{s.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <form onSubmit={submit} className="lg:col-span-2 bg-white rounded-2xl border p-5 h-fit flex flex-col gap-3" style={{ borderColor: "var(--line)" }}>
          <h3 className="font-semibold text-sm flex items-center gap-1.5 mb-1" style={{ color: "var(--ink)" }}><Plus size={15} /> افزودن پرامپت جدید</h3>
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="عنوان پرامپت" className="w-full py-2 px-3 rounded-lg text-sm border" style={{ borderColor: "var(--line)" }} />
          <select value={form.cat} onChange={(e) => setForm({ ...form, cat: e.target.value })} className="w-full py-2 px-3 rounded-lg text-sm border bg-white" style={{ borderColor: "var(--line)" }}>
            {CATEGORIES.filter((c) => c.id !== "all").map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
          <input value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value.replace(/\D/g, "") })} placeholder="قیمت (تومان)" className="w-full py-2 px-3 rounded-lg text-sm border" style={{ borderColor: "var(--line)" }} />
          <textarea value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} placeholder="توضیح کوتاه" rows={3} className="w-full py-2 px-3 rounded-lg text-sm border resize-none" style={{ borderColor: "var(--line)" }} />
          <button type="submit" className="tile-btn text-sm py-2.5 rounded-full text-white mt-1" style={{ background: "var(--firouzeh)" }}>انتشار در بازار</button>
        </form>

        <div className="lg:col-span-3 flex flex-col gap-3">
          {myPrompts.length === 0 && (
            <div className="text-center py-16 rounded-2xl border border-dashed text-sm" style={{ borderColor: "var(--line)", color: "var(--slate)" }}>هنوز پرامپتی اضافه نکردی.</div>
          )}
          {myPrompts.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl border p-4 flex items-center gap-3" style={{ borderColor: "var(--line)" }}>
              <div className="flex-1">
                <span className="mono-label text-[10px] px-2 py-0.5 rounded-full" style={{ background: "#F1EADC", color: "var(--firouzeh-deep)" }}>{CATEGORIES.find((c) => c.id === p.cat)?.label}</span>
                <h4 className="font-semibold text-sm mt-1.5" style={{ color: "var(--ink)" }}>{p.title}</h4>
                <p className="text-xs mt-0.5" style={{ color: "var(--slate)" }}>{toman(p.price)} · {p.sales.toLocaleString("fa-IR")} فروش</p>
              </div>
              <button onClick={() => removePrompt(p.id)} className="p-2 rounded-lg" style={{ color: "var(--anar)" }}><Trash2 size={16} /></button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProfileView({ prompts, owned, loggedIn, userName, setView }) {
  if (!loggedIn) {
    return (
      <section className="max-w-md mx-auto px-5 py-24 text-center">
        <Library size={28} className="mx-auto mb-4" style={{ color: "var(--firouzeh)" }} />
        <h2 className="display text-xl mb-2" style={{ color: "var(--ink)" }}>اول وارد شو</h2>
        <p className="text-sm mb-6" style={{ color: "var(--slate)" }}>برای دیدن کتابخانه‌ات باید وارد حسابت بشی.</p>
        <button onClick={() => setView("auth")} className="tile-btn text-sm px-5 py-2.5 rounded-full text-white" style={{ background: "var(--ink)" }}>ورود / ثبت‌نام</button>
      </section>
    );
  }

  const ownedPrompts = prompts.filter((p) => owned.includes(p.id));

  return (
    <section className="max-w-3xl mx-auto px-5 py-10">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold" style={{ background: "var(--ink)" }}>
          {userName?.[0] || "ک"}
        </div>
        <div>
          <h2 className="display text-xl" style={{ color: "var(--ink)" }}>{userName}</h2>
          <p className="text-xs" style={{ color: "var(--slate)" }}>{ownedPrompts.length.toLocaleString("fa-IR")} پرامپت در کتابخانه</p>
        </div>
      </div>

      {ownedPrompts.length === 0 ? (
        <div className="text-center py-16 rounded-2xl border border-dashed text-sm" style={{ borderColor: "var(--line)", color: "var(--slate)" }}>
          هنوز چیزی نخریدی — از <button onClick={() => setView("market")} style={{ color: "var(--firouzeh-deep)" }} className="font-semibold">بازار</button> شروع کن.
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {ownedPrompts.map((p) => (
            <div key={p.id} className="bg-white rounded-2xl border p-4 flex items-center gap-4" style={{ borderColor: "var(--line)" }}>
              <div className="flex-1">
                <span className="mono-label text-[10px] px-2 py-0.5 rounded-full" style={{ background: "#F1EADC", color: "var(--firouzeh-deep)" }}>{CATEGORIES.find((c) => c.id === p.cat)?.label}</span>
                <h4 className="font-semibold text-sm mt-1.5" style={{ color: "var(--ink)" }}>{p.title}</h4>
                <p className="text-xs mt-0.5" style={{ color: "var(--slate)" }}>غرفه‌دار: {p.seller}</p>
              </div>
              <button className="tile-btn text-xs px-4 py-2 rounded-full border font-medium" style={{ borderColor: "var(--firouzeh)", color: "var(--firouzeh-deep)" }}>مشاهده متن</button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default function BazarPrompt() {
  const [view, setView] = useState("market");
  const [prompts, setPrompts] = useState(INITIAL_PROMPTS);
  const [selected, setSelected] = useState(null);
  const [owned, setOwned] = useState([]);
  const [toast, setToast] = useState(null);
  const [loggedIn, setLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");

  const myPrompts = prompts.filter((p) => p.seller === SELLER_NAME);

  function buy(p) {
    setOwned((o) => [...o, p.id]);
    setSelected(null);
    setToast(`خرید موفق — «${p.title}» به کتابخانه‌ات اضافه شد`);
    setTimeout(() => setToast(null), 2600);
  }

  function addPrompt(data) {
    setPrompts((prev) => [{ id: Date.now(), seller: SELLER_NAME, rating: 5.0, sales: 0, ...data }, ...prev]);
    setToast("پرامپت با موفقیت منتشر شد");
    setTimeout(() => setToast(null), 2200);
  }

  function removePrompt(id) {
    setPrompts((prev) => prev.filter((p) => p.id !== id));
  }

  function onAuthSuccess(name) {
    setLoggedIn(true);
    setUserName(name);
    setView("market");
    setToast(`خوش اومدی، ${name}`);
    setTimeout(() => setToast(null), 2200);
  }

  function logout() {
    setLoggedIn(false);
    setUserName("");
    setView("market");
  }

  return (
    <div style={{ fontFamily: "'Vazirmatn', sans-serif", background: "var(--paper)" }} dir="rtl" className="w-full min-h-full relative">
      <Style />
      <Header view={view} setView={setView} cartCount={owned.length} loggedIn={loggedIn} userName={userName} logout={logout} />

      {view === "market" && <MarketView prompts={prompts} owned={owned} setSelected={setSelected} />}
      {view === "auth" && <AuthView onSuccess={onAuthSuccess} />}
      {view === "seller" && <SellerView myPrompts={myPrompts} addPrompt={addPrompt} removePrompt={removePrompt} loggedIn={loggedIn} setView={setView} />}
      {view === "profile" && <ProfileView prompts={prompts} owned={owned} loggedIn={loggedIn} userName={userName} setView={setView} />}

      {selected && (
        <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center p-0 sm:p-6" style={{ background: "rgba(23,35,63,0.55)" }} onClick={() => setSelected(null)}>
          <div onClick={(e) => e.stopPropagation()} className="bg-white w-full sm:max-w-md sm:rounded-2xl rounded-t-2xl p-6 relative" style={{ border: "1px solid var(--line)" }}>
            <button onClick={() => setSelected(null)} className="absolute top-4 left-4" style={{ color: "var(--slate)" }}><X size={18} /></button>
            <span className="mono-label text-[11px] px-2 py-0.5 rounded-full" style={{ background: "#F1EADC", color: "var(--firouzeh-deep)" }}>{CATEGORIES.find((c) => c.id === selected.cat)?.label}</span>
            <h2 className="display text-xl mt-3 mb-1" style={{ color: "var(--ink)" }}>{selected.title}</h2>
            <p className="text-xs mb-4" style={{ color: "var(--slate)" }}>غرفه‌دار: {selected.seller} · {selected.rating} امتیاز · {selected.sales.toLocaleString("fa-IR")} فروش</p>
            <p className="text-sm leading-7 mb-6" style={{ color: "var(--ink)" }}>{selected.desc}</p>
            <div className="flex items-center justify-between">
              <span className="mono-label text-lg font-bold" style={{ color: "var(--ink)" }}>{toman(selected.price)}</span>
              {owned.includes(selected.id) ? (
                <span className="flex items-center gap-1.5 text-sm px-4 py-2 rounded-full" style={{ color: "var(--firouzeh-deep)", background: "#EAF4F1" }}><Check size={15} /> قبلاً خریداری شده</span>
              ) : !loggedIn ? (
                <button onClick={() => { setSelected(null); setView("auth"); }} className="tile-btn text-sm px-5 py-2.5 rounded-full text-white" style={{ background: "var(--ink)" }}>برای خرید وارد شو</button>
              ) : (
                <button onClick={() => buy(selected)} className="tile-btn text-sm px-5 py-2.5 rounded-full text-white" style={{ background: "var(--firouzeh)" }}>خرید و دریافت آنی</button>
              )}
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 text-sm px-5 py-3 rounded-full text-white" style={{ background: "var(--ink)" }}>
          <Check size={15} color="var(--firouzeh)" /> {toast}
        </div>
      )}
    </div>
  );
}
