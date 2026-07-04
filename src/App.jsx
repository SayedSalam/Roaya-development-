import React, { useState, useEffect, useMemo } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar,
} from "recharts";
import {
  Building2, LayoutDashboard, Home, Users, KanbanSquare, UserSquare2,
  CalendarDays, BadgeDollarSign, FileText, Megaphone, BarChart3, Settings,
  Search, Bell, Moon, Sun, Languages, ChevronLeft, ChevronRight, Menu, X,
  Plus, Filter, Download, MapPin, BedDouble, Bath, Maximize, ArrowUpRight,
  ArrowDownRight, TrendingUp, Mail, Lock, Trophy, Phone, Calendar, Star,
  CheckCircle2, Clock, Eye, ChevronDown, LogOut,
} from "lucide-react";

/* ----------------------------- design tokens ----------------------------- */
const BRAND = { royal: "#0F4C81", gold: "#D4A017" };
const STATUS = {
  Available: "#22C55E", Reserved: "#F59E0B", Sold: "#EF4444", "New Launch": "#3B82F6",
};
const tokens = (dark) =>
  dark
    ? { bg: "#0B1320", card: "#162033", soft: "#0F1A2E", text: "#E6EAF2", sub: "#94A3B8", border: "#243049", hover: "#1B2740" }
    : { bg: "#F8F9FB", card: "#FFFFFF", soft: "#F2F4F8", text: "#111827", sub: "#6B7280", border: "#E8EBF0", hover: "#F4F6FA" };

/* --------------------------------- i18n ---------------------------------- */
const DICT = {
  en: {
    dir: "ltr", font: "Inter, system-ui, sans-serif",
    search: "Search properties, clients, deals…",
    nav: {
      dashboard: "Dashboard", properties: "Properties", crm: "Leads Pipeline",
      clients: "Clients", agents: "Sales Team", meetings: "Meetings",
      deals: "Sales & Contracts", marketing: "Marketing", reports: "Reports", settings: "Settings",
    },
    login: {
      tagline: "Transform the way you manage real estate.",
      desc: "ROAYA gives leading developers a single, elegant command center for properties, clients, and deals.",
      welcome: "Welcome back", sub: "Sign in to your ROAYA workspace",
      email: "Email", pass: "Password", remember: "Remember me",
      signin: "Sign in", google: "Continue with Google", or: "or",
    },
  },
  ar: {
    dir: "rtl", font: "Cairo, system-ui, sans-serif",
    search: "ابحث عن وحدات، عملاء، صفقات…",
    nav: {
      dashboard: "لوحة التحكم", properties: "الوحدات", crm: "مسار العملاء",
      clients: "العملاء", agents: "فريق المبيعات", meetings: "المواعيد",
      deals: "المبيعات والعقود", marketing: "التسويق", reports: "التقارير", settings: "الإعدادات",
    },
    login: {
      tagline: "غيّر طريقتك في إدارة العقارات.",
      desc: "روايا تمنح كبرى الشركات العقارية مركز تحكم أنيق واحد للوحدات والعملاء والصفقات.",
      welcome: "أهلاً بعودتك", sub: "سجّل الدخول إلى مساحة عمل روايا",
      email: "البريد الإلكتروني", pass: "كلمة المرور", remember: "تذكرني",
      signin: "تسجيل الدخول", google: "المتابعة عبر جوجل", or: "أو",
    },
  },
};

/* ------------------------------- mock data ------------------------------- */
const KPIS = [
  { label: "Total Properties", value: "2,540", unit: "Units", delta: 4.2, icon: Building2 },
  { label: "Available Units", value: "1,420", unit: "Units", delta: -1.8, icon: Home },
  { label: "Monthly Sales", value: "$3.8M", unit: "", delta: 12.5, icon: BadgeDollarSign },
  { label: "New Leads", value: "275", unit: "Clients", delta: 8.1, icon: Users },
  { label: "Conversion Rate", value: "18%", unit: "", delta: 2.3, icon: TrendingUp },
  { label: "Revenue Growth", value: "+12.5%", unit: "", delta: 12.5, icon: ArrowUpRight },
];
const SALES = [
  { m: "Jan", v: 2.1 }, { m: "Feb", v: 2.6 }, { m: "Mar", v: 2.3 }, { m: "Apr", v: 3.0 },
  { m: "May", v: 3.4 }, { m: "Jun", v: 3.1 }, { m: "Jul", v: 3.8 }, { m: "Aug", v: 3.6 },
  { m: "Sep", v: 4.2 }, { m: "Oct", v: 4.0 }, { m: "Nov", v: 4.6 }, { m: "Dec", v: 5.1 },
];
const STATUS_PIE = [
  { name: "Available", value: 1420 }, { name: "Reserved", value: 460 },
  { name: "Sold", value: 540 }, { name: "New Launch", value: 120 },
];
const AGENT_BARS = [
  { name: "Omar", v: 4.8 }, { name: "Layla", v: 4.2 }, { name: "Khalid", v: 3.9 },
  { name: "Sara", v: 3.4 }, { name: "Yousef", v: 2.7 }, { name: "Nour", v: 2.1 },
];
const PROJECTS = ["Marina Heights", "Palm Residences", "The Address", "Skyline Tower", "Royal Gardens"];
const TYPES = ["Apartment", "Villa", "Townhouse", "Penthouse", "Studio"];
const LOC = ["Riyadh", "Jeddah", "Dubai Marina", "Khobar", "New Cairo"];
const STAT_KEYS = ["Available", "Reserved", "Sold", "New Launch"];
const PROPERTIES = Array.from({ length: 14 }).map((_, i) => ({
  id: i + 1,
  code: `RY-${1200 + i * 7}`,
  project: PROJECTS[i % PROJECTS.length],
  location: LOC[i % LOC.length],
  type: TYPES[i % TYPES.length],
  price: 480000 + (i % 9) * 215000,
  area: 95 + (i % 8) * 42,
  beds: 1 + (i % 5),
  baths: 1 + (i % 3),
  status: STAT_KEYS[i % STAT_KEYS.length],
  hue: (i * 47) % 360,
}));
const AGENTS = [
  { name: "Omar Al-Rashid", role: "Senior Agent", target: 5.0, achieved: 4.8, conv: 24, hue: 210 },
  { name: "Layla Hassan", role: "Sales Agent", target: 4.5, achieved: 4.2, conv: 21, hue: 280 },
  { name: "Khalid Nasser", role: "Sales Agent", target: 4.0, achieved: 3.9, conv: 19, hue: 160 },
  { name: "Sara Mansour", role: "Sales Agent", target: 3.8, achieved: 3.4, conv: 17, hue: 30 },
  { name: "Yousef Adel", role: "Junior Agent", target: 3.0, achieved: 2.7, conv: 14, hue: 340 },
  { name: "Nour Salim", role: "Junior Agent", target: 2.5, achieved: 2.1, conv: 12, hue: 120 },
];
const CLIENTS = [
  { name: "Ahmed Farouk", phone: "+966 50 003 5367", email: "ahmed@example.com", interest: "Penthouse · The Address", stage: "Negotiation", hue: 210 },
  { name: "Mona Khalil", phone: "+966 55 221 8842", email: "mona@example.com", interest: "Villa · Royal Gardens", stage: "Site Visit", hue: 300 },
  { name: "Tarek Said", phone: "+971 52 119 0043", email: "tarek@example.com", interest: "Apartment · Marina Heights", stage: "Qualified", hue: 150 },
  { name: "Hana Adel", phone: "+966 53 778 1120", email: "hana@example.com", interest: "Studio · Skyline Tower", stage: "New", hue: 40 },
];
const initialLeads = {
  "New Inquiry": [
    { id: "l1", name: "Faisal Bin Saud", project: "Marina Heights", value: 720000 },
    { id: "l2", name: "Reem Al-Otaibi", project: "Palm Residences", value: 540000 },
  ],
  Qualified: [
    { id: "l3", name: "Tarek Said", project: "The Address", value: 1250000 },
    { id: "l4", name: "Dina Magdy", project: "Royal Gardens", value: 880000 },
  ],
  "Site Visit": [{ id: "l5", name: "Mona Khalil", project: "Royal Gardens", value: 1600000 }],
  "Offer Sent": [{ id: "l6", name: "Ahmed Farouk", project: "The Address", value: 2100000 }],
  Closed: [{ id: "l7", name: "Saleh Murad", project: "Skyline Tower", value: 960000 }],
};
const KCOLS = ["New Inquiry", "Qualified", "Site Visit", "Offer Sent", "Closed"];

const money = (n) => "$" + n.toLocaleString("en-US");

/* ----------------------------- small pieces ------------------------------ */
function Logo({ C, size = 30 }) {
  return (
    <div className="flex items-center gap-2 select-none">
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
        <rect x="3" y="14" width="9" height="23" rx="2" fill={BRAND.royal} />
        <rect x="15.5" y="6" width="9" height="31" rx="2" fill={BRAND.royal} />
        <rect x="28" y="18" width="9" height="19" rx="2" fill={BRAND.gold} />
        <circle cx="20" cy="11" r="2.4" fill={BRAND.gold} />
      </svg>
      <span style={{ color: C.text, fontWeight: 800, letterSpacing: "0.18em", fontSize: 18 }}>
        ROAYA
      </span>
    </div>
  );
}
function StatusBadge({ status }) {
  const c = STATUS[status];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold"
      style={{ color: c, background: c + "1f" }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />
      {status}
    </span>
  );
}
function Thumb({ hue, size = "h-12 w-16" }) {
  return (
    <div
      className={`${size} shrink-0 rounded-lg flex items-center justify-center`}
      style={{ background: `linear-gradient(135deg, hsl(${hue} 45% 38%), hsl(${(hue + 40) % 360} 55% 28%))` }}
    >
      <Building2 size={18} color="#ffffff" opacity={0.9} />
    </div>
  );
}
function Avatar({ hue, name, size = 40 }) {
  const initials = name.split(" ").map((w) => w[0]).slice(0, 2).join("");
  return (
    <div
      className="shrink-0 rounded-full flex items-center justify-center font-bold text-white"
      style={{ width: size, height: size, fontSize: size * 0.36, background: `linear-gradient(135deg, hsl(${hue} 55% 45%), hsl(${(hue + 50) % 360} 60% 35%))` }}
    >
      {initials}
    </div>
  );
}

/* ------------------------------- login ----------------------------------- */
function Login({ C, t, onLogin }) {
  return (
    <div className="min-h-screen w-full grid lg:grid-cols-2" style={{ background: C.bg }}>
      {/* visual side */}
      <div className="relative hidden lg:flex flex-col justify-between p-12 overflow-hidden"
        style={{ background: `linear-gradient(150deg, ${BRAND.royal} 0%, #0a3258 55%, #07223d 100%)` }}>
        <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 600 240" preserveAspectRatio="none" style={{ opacity: 0.22 }}>
          {[20, 70, 120, 175, 235, 300, 360, 420, 485, 545].map((x, i) => (
            <rect key={i} x={x} y={120 - (i % 4) * 22} width="42" height={240} rx="3" fill="#ffffff" />
          ))}
        </svg>
        <Logo C={{ text: "#fff" }} size={34} />
        <div className="relative z-10 max-w-md">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium"
            style={{ background: "#ffffff1a", color: BRAND.gold }}>
            <Star size={12} fill={BRAND.gold} /> Premium real estate platform
          </div>
          <h1 className="text-4xl font-extrabold leading-tight text-white">{t.login.tagline}</h1>
          <p className="mt-4 text-base leading-relaxed" style={{ color: "#cdd9e8" }}>{t.login.desc}</p>
        </div>
        <div className="relative z-10 flex gap-8 text-white">
          {[["2,540", "Units"], ["40+", "Clients"], ["$45M", "Pipeline"]].map(([a, b]) => (
            <div key={b}>
              <div className="text-2xl font-extrabold" style={{ color: BRAND.gold }}>{a}</div>
              <div className="text-xs" style={{ color: "#9fb3c8" }}>{b}</div>
            </div>
          ))}
        </div>
      </div>

      {/* form side */}
      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm rounded-2xl border p-8 fade-in"
          style={{ background: C.card, borderColor: C.border, boxShadow: "0 24px 60px -20px rgba(15,76,129,0.25)" }}>
          <div className="lg:hidden mb-6"><Logo C={C} /></div>
          <h2 className="text-2xl font-bold" style={{ color: C.text }}>{t.login.welcome}</h2>
          <p className="mt-1 text-sm" style={{ color: C.sub }}>{t.login.sub}</p>

          <div className="mt-6 space-y-4">
            <Field C={C} icon={Mail} label={t.login.email} placeholder="sayedsalam@gmail.com" />
            <Field C={C} icon={Lock} label={t.login.pass} placeholder="••••••••" type="password" />
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2" style={{ color: C.sub }}>
                <input type="checkbox" defaultChecked className="h-4 w-4 rounded" style={{ accentColor: BRAND.royal }} />
                {t.login.remember}
              </label>
              <a href="#" style={{ color: BRAND.royal }} className="font-medium">Forgot?</a>
            </div>
            <button onClick={onLogin}
              className="w-full rounded-xl py-3 font-semibold text-white transition active:scale-95"
              style={{ background: `linear-gradient(135deg, ${BRAND.royal}, #1466ac)` }}>
              {t.login.signin}
            </button>
            <div className="flex items-center gap-3 py-1">
              <div className="h-px flex-1" style={{ background: C.border }} />
              <span className="text-xs" style={{ color: C.sub }}>{t.login.or}</span>
              <div className="h-px flex-1" style={{ background: C.border }} />
            </div>
            <button onClick={onLogin}
              className="w-full rounded-xl border py-3 font-semibold transition hover:opacity-80 flex items-center justify-center gap-2"
              style={{ borderColor: C.border, color: C.text, background: C.soft }}>
              <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.4 5.4 2.5 13.3l7.8 6C12.2 13.3 17.6 9.5 24 9.5z" /><path fill="#4285F4" d="M46.1 24.6c0-1.6-.1-3.1-.4-4.6H24v9.3h12.4c-.5 2.9-2.1 5.3-4.6 7l7.1 5.5c4.2-3.9 6.6-9.6 6.6-17.2z" /><path fill="#FBBC05" d="M10.3 28.7c-.5-1.5-.8-3-.8-4.7s.3-3.2.8-4.7l-7.8-6C.9 16.4 0 20.1 0 24s.9 7.6 2.5 10.7l7.8-6z" /><path fill="#34A853" d="M24 48c6.2 0 11.4-2 15.2-5.5l-7.1-5.5c-2 1.3-4.6 2.1-8.1 2.1-6.4 0-11.8-3.8-13.7-9.2l-7.8 6C6.4 42.6 14.6 48 24 48z" /></svg>
              {t.login.google}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
function Field({ C, icon: Icon, label, placeholder, type = "text" }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium" style={{ color: C.text }}>{label}</span>
      <div className="flex items-center gap-2 rounded-xl border px-3"
        style={{ borderColor: C.border, background: C.soft }}>
        <Icon size={16} color={C.sub} />
        <input type={type} placeholder={placeholder}
          className="w-full bg-transparent py-2.5 text-sm outline-none"
          style={{ color: C.text }} />
      </div>
    </label>
  );
}

/* ------------------------------- shell ----------------------------------- */
const NAV = [
  ["dashboard", LayoutDashboard], ["properties", Home], ["crm", KanbanSquare],
  ["clients", UserSquare2], ["agents", Users], ["meetings", CalendarDays],
  ["deals", BadgeDollarSign], ["marketing", Megaphone], ["reports", BarChart3], ["settings", Settings],
];

function Sidebar({ C, t, route, setRoute, collapsed, mobileOpen, setMobileOpen }) {
  const Item = ([key, Icon]) => {
    const active = route === key;
    return (
      <button key={key} onClick={() => { setRoute(key); setMobileOpen(false); }}
        className="group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition"
        style={{
          background: active ? BRAND.royal : "transparent",
          color: active ? "#fff" : C.sub,
        }}
        onMouseEnter={(e) => { if (!active) e.currentTarget.style.background = C.hover; }}
        onMouseLeave={(e) => { if (!active) e.currentTarget.style.background = "transparent"; }}>
        <Icon size={19} className="shrink-0" />
        {!collapsed && <span className="truncate">{t.nav[key]}</span>}
        {active && !collapsed && <span className="ms-auto h-1.5 w-1.5 rounded-full" style={{ background: BRAND.gold }} />}
      </button>
    );
  };
  return (
    <>
      {mobileOpen && <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setMobileOpen(false)} />}
      <aside
        className={`fixed z-40 flex h-screen flex-col border-e transition-all lg:static ${mobileOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
        style={{ width: collapsed ? 76 : 248, background: C.card, borderColor: C.border }}>
        <div className="flex h-16 items-center px-4" style={{ borderBottom: `1px solid ${C.border}` }}>
          {collapsed ? <Logo C={C} size={28} /> : <Logo C={C} />}
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto p-3">{NAV.map(Item)}</nav>
        <div className="p-3" style={{ borderTop: `1px solid ${C.border}` }}>
          <div className="flex items-center gap-3 rounded-xl px-2 py-2" style={{ background: C.soft }}>
            <Avatar hue={210} name="Hatem Badran" size={36} />
            {!collapsed && (
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold" style={{ color: C.text }}>Sayed Salam</div>
                <div className="truncate text-xs" style={{ color: C.sub }}> Admin</div>
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}

function Topbar({ C, t, dark, setDark, lang, setLang, collapsed, setCollapsed, setMobileOpen, route, onLogout }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const notifs = [
    { icon: Users, t: "New lead: Faisal Bin Saud", s: "Marina Heights · 2m ago", c: STATUS["New Launch"] },
    { icon: CalendarDays, t: "Site visit in 1 hour", s: "Mona Khalil · Royal Gardens", c: STATUS.Reserved },
    { icon: FileText, t: "Contract RY-0042 expiring", s: "Renew within 3 days", c: STATUS.Sold },
    { icon: BadgeDollarSign, t: "Payment due", s: "Ahmed Farouk · $180,000", c: STATUS.Available },
  ];
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b px-4"
      style={{ background: C.card + "f0", borderColor: C.border, backdropFilter: "blur(8px)" }}>
      <button className="lg:hidden" onClick={() => setMobileOpen(true)} style={{ color: C.text }}><Menu size={22} /></button>
      <button className="hidden lg:block rounded-lg p-1.5" onClick={() => setCollapsed((v) => !v)}
        style={{ color: C.sub }}>{collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}</button>

      <div className="hidden sm:flex flex-1 items-center gap-2 rounded-xl border px-3 max-w-md"
        style={{ borderColor: C.border, background: C.soft }}>
        <Search size={16} color={C.sub} />
        <input placeholder={t.search} className="w-full bg-transparent py-2 text-sm outline-none" style={{ color: C.text }} />
      </div>
      <div className="flex-1 sm:hidden" />

      <button onClick={() => setLang(lang === "en" ? "ar" : "en")}
        className="flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-medium" style={{ color: C.sub, background: C.soft }}>
        <Languages size={17} /> {lang === "en" ? "ع" : "EN"}
      </button>
      <button onClick={() => setDark((v) => !v)} className="rounded-lg p-2" style={{ color: C.sub, background: C.soft }}>
        {dark ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      <div className="relative">
        <button onClick={() => setNotifOpen((v) => !v)} className="relative rounded-lg p-2" style={{ color: C.sub, background: C.soft }}>
          <Bell size={18} />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full" style={{ background: STATUS.Sold }} />
        </button>
        {notifOpen && (
          <div className="absolute end-0 mt-2 w-80 rounded-xl border p-2 fade-in"
            style={{ background: C.card, borderColor: C.border, boxShadow: "0 20px 50px -15px rgba(0,0,0,0.3)" }}>
            <div className="px-2 py-1.5 text-sm font-semibold" style={{ color: C.text }}>Notifications</div>
            {notifs.map((n, i) => (
              <div key={i} className="flex items-start gap-3 rounded-lg p-2" style={{ color: C.text }}
                onMouseEnter={(e) => (e.currentTarget.style.background = C.hover)}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
                <span className="mt-0.5 rounded-lg p-1.5" style={{ background: n.c + "22", color: n.c }}><n.icon size={15} /></span>
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium">{n.t}</div>
                  <div className="truncate text-xs" style={{ color: C.sub }}>{n.s}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <button onClick={onLogout} className="rounded-lg p-2" style={{ color: C.sub, background: C.soft }}><LogOut size={18} /></button>
    </header>
  );
}

/* ------------------------------ UI helpers ------------------------------- */
function Card({ C, children, className = "", style = {} }) {
  return (
    <div className={`rounded-2xl border ${className}`}
      style={{ background: C.card, borderColor: C.border, ...style }}>{children}</div>
  );
}
function PageHead({ C, title, sub, action }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight" style={{ color: C.text }}>{title}</h1>
        {sub && <p className="mt-1 text-sm" style={{ color: C.sub }}>{sub}</p>}
      </div>
      {action}
    </div>
  );
}
function GoldBtn({ children, onClick, C }) {
  return (
    <button onClick={onClick}
      className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition active:scale-95"
      style={{ background: `linear-gradient(135deg, ${BRAND.royal}, #1568ad)` }}>{children}</button>
  );
}
function GhostBtn({ children, onClick, C }) {
  return (
    <button onClick={onClick}
      className="inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition"
      style={{ borderColor: C.border, color: C.text, background: C.card }}>{children}</button>
  );
}

/* ------------------------------ dashboard -------------------------------- */
function Dashboard({ C, dark }) {
  const tip = { background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, color: C.text };
  return (
    <div className="fade-in">
      <PageHead C={C} title="Executive Dashboard" sub="Real-time overview of your real estate operation"
        action={<GoldBtn C={C}><Download size={16} /> Export report</GoldBtn>} />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {KPIS.map((k) => {
          const up = k.delta >= 0;
          return (
            <Card C={C} key={k.label} className="p-4">
              <div className="flex items-center justify-between">
                <span className="rounded-lg p-2" style={{ background: BRAND.royal + "14", color: BRAND.royal }}><k.icon size={18} /></span>
                <span className="inline-flex items-center gap-0.5 text-xs font-semibold" style={{ color: up ? STATUS.Available : STATUS.Sold }}>
                  {up ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}{Math.abs(k.delta)}%
                </span>
              </div>
              <div className="mt-3 text-2xl font-extrabold" style={{ color: C.text }}>{k.value}</div>
              <div className="text-xs" style={{ color: C.sub }}>{k.label}{k.unit ? ` · ${k.unit}` : ""}</div>
            </Card>
          );
        })}
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        <Card C={C} className="p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div><h3 className="font-bold" style={{ color: C.text }}>Sales Performance</h3>
              <p className="text-xs" style={{ color: C.sub }}>Monthly revenue ($M) · last 12 months</p></div>
            <span className="text-sm font-bold" style={{ color: STATUS.Available }}>+34% YoY</span>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={SALES} margin={{ left: -18 }}>
              <defs>
                <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={BRAND.royal} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={BRAND.royal} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
              <XAxis dataKey="m" stroke={C.sub} fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke={C.sub} fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tip} />
              <Line type="monotone" dataKey="v" stroke={BRAND.royal} strokeWidth={3} dot={false}
                activeDot={{ r: 5, fill: BRAND.gold }} fill="url(#g)" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card C={C} className="p-5">
          <h3 className="mb-1 font-bold" style={{ color: C.text }}>Property Status</h3>
          <p className="mb-2 text-xs" style={{ color: C.sub }}>Inventory distribution</p>
          <ResponsiveContainer width="100%" height={190}>
            <PieChart>
              <Pie data={STATUS_PIE} dataKey="value" nameKey="name" innerRadius={52} outerRadius={78} paddingAngle={3}>
                {STATUS_PIE.map((e) => <Cell key={e.name} fill={STATUS[e.name]} />)}
              </Pie>
              <Tooltip contentStyle={tip} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {STATUS_PIE.map((e) => (
              <div key={e.name} className="flex items-center gap-2 text-xs" style={{ color: C.sub }}>
                <span className="h-2.5 w-2.5 rounded-sm" style={{ background: STATUS[e.name] }} />
                {e.name} <span className="ms-auto font-semibold" style={{ color: C.text }}>{e.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card C={C} className="mt-5 p-5">
        <h3 className="mb-1 font-bold" style={{ color: C.text }}>Sales Team Performance</h3>
        <p className="mb-3 text-xs" style={{ color: C.sub }}>Revenue closed by agent ($M)</p>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={AGENT_BARS} margin={{ left: -18 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.border} vertical={false} />
            <XAxis dataKey="name" stroke={C.sub} fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke={C.sub} fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={tip} cursor={{ fill: C.hover }} />
            <Bar dataKey="v" radius={[6, 6, 0, 0]} fill={BRAND.royal}>
              {AGENT_BARS.map((e, i) => <Cell key={i} fill={i === 0 ? BRAND.gold : BRAND.royal} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}

/* ------------------------------ properties ------------------------------- */
function Properties({ C, onOpen }) {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All");
  const rows = useMemo(() =>
    PROPERTIES.filter((p) =>
      (status === "All" || p.status === status) &&
      (p.code + p.project + p.location + p.type).toLowerCase().includes(q.toLowerCase())
    ), [q, status]);
  return (
    <div className="fade-in">
      <PageHead C={C} title="Properties" sub={`${rows.length} of ${PROPERTIES.length} units`}
        action={<div className="flex gap-2"><GhostBtn C={C}><Download size={16} /> Export</GhostBtn><GoldBtn C={C}><Plus size={16} /> Add property</GoldBtn></div>} />

      <Card C={C} className="overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 p-4" style={{ borderBottom: `1px solid ${C.border}` }}>
          <div className="flex items-center gap-2 rounded-xl border px-3" style={{ borderColor: C.border, background: C.soft }}>
            <Search size={15} color={C.sub} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search units…"
              className="bg-transparent py-2 text-sm outline-none" style={{ color: C.text }} />
          </div>
          <div className="flex items-center gap-1">
            {["All", ...STAT_KEYS].map((s) => (
              <button key={s} onClick={() => setStatus(s)}
                className="rounded-lg px-3 py-1.5 text-xs font-semibold transition"
                style={{ background: status === s ? BRAND.royal : C.soft, color: status === s ? "#fff" : C.sub }}>{s}</button>
            ))}
          </div>
          <button className="ms-auto inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm" style={{ color: C.sub, background: C.soft }}>
            <Filter size={14} /> Filters
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ color: C.sub, borderBottom: `1px solid ${C.border}` }}>
                {["Unit", "Project", "Location", "Type", "Area", "Price", "Status", ""].map((h) => (
                  <th key={h} className="whitespace-nowrap px-4 py-3 text-start text-xs font-semibold uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => (
                <tr key={p.id} className="cursor-pointer transition" onClick={() => onOpen(p)}
                  style={{ borderBottom: `1px solid ${C.border}`, color: C.text }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = C.hover)}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Thumb hue={p.hue} />
                      <span className="font-semibold" style={{ color: BRAND.royal }}>{p.code}</span>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-medium">{p.project}</td>
                  <td className="whitespace-nowrap px-4 py-3" style={{ color: C.sub }}>{p.location}</td>
                  <td className="whitespace-nowrap px-4 py-3">{p.type}</td>
                  <td className="whitespace-nowrap px-4 py-3">{p.area} m²</td>
                  <td className="whitespace-nowrap px-4 py-3 font-bold">{money(p.price)}</td>
                  <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
                  <td className="px-4 py-3"><ChevronRight size={16} color={C.sub} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between p-4 text-sm" style={{ color: C.sub }}>
          <span>Showing 1–{rows.length} of {PROPERTIES.length}</span>
          <div className="flex gap-1">
            {["‹", "1", "2", "3", "›"].map((n, i) => (
              <button key={i} className="h-8 w-8 rounded-lg text-sm font-medium"
                style={{ background: n === "1" ? BRAND.royal : C.soft, color: n === "1" ? "#fff" : C.sub }}>{n}</button>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

function PropertyDetail({ C, p, onBack }) {
  const specs = [
    [BedDouble, `${p.beds} Bedrooms`], [Bath, `${p.baths} Bathrooms`],
    [Maximize, `${p.area} m²`], [MapPin, p.location],
  ];
  const timeline = [
    ["Created", "Jan 12, 2025", STATUS["New Launch"]],
    ["Listed available", "Feb 02, 2025", STATUS.Available],
    ["Reserved", "Mar 18, 2025", STATUS.Reserved],
    ["Sold", "—", STATUS.Sold],
  ];
  return (
    <div className="fade-in">
      <button onClick={onBack} className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium" style={{ color: BRAND.royal }}>
        <ChevronLeft size={16} /> Back to properties
      </button>
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-5">
          <Card C={C} className="overflow-hidden">
            <div className="relative h-72"
              style={{ background: `linear-gradient(135deg, hsl(${p.hue} 45% 36%), hsl(${(p.hue + 50) % 360} 50% 24%))` }}>
              <div className="absolute left-4 top-4"><StatusBadge status={p.status} /></div>
              <Building2 className="absolute right-6 bottom-6" size={64} color="#ffffff" opacity={0.25} />
            </div>
            <div className="flex gap-2 p-3">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="h-16 flex-1 rounded-lg"
                  style={{ background: `linear-gradient(135deg, hsl(${(p.hue + i * 18) % 360} 40% 40%), hsl(${(p.hue + i * 18 + 30) % 360} 45% 28%))`, opacity: i === 0 ? 1 : 0.6 }} />
              ))}
            </div>
          </Card>

          <Card C={C} className="p-5">
            <h3 className="mb-3 font-bold" style={{ color: C.text }}>Specifications</h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {specs.map(([Icon, label], i) => (
                <div key={i} className="rounded-xl p-3" style={{ background: C.soft }}>
                  <Icon size={18} color={BRAND.royal} />
                  <div className="mt-2 text-sm font-semibold" style={{ color: C.text }}>{label}</div>
                </div>
              ))}
            </div>
            <h3 className="mb-2 mt-5 font-bold" style={{ color: C.text }}>Amenities</h3>
            <div className="flex flex-wrap gap-2">
              {["Private pool", "Smart home", "24/7 security", "Gym", "Sea view", "Parking ×2", "Concierge"].map((a) => (
                <span key={a} className="rounded-full px-3 py-1 text-xs font-medium" style={{ background: C.soft, color: C.sub }}>{a}</span>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-5">
          <Card C={C} className="p-5">
            <div className="text-xs font-semibold uppercase tracking-wide" style={{ color: C.sub }}>{p.code} · {p.type}</div>
            <h2 className="mt-1 text-xl font-extrabold" style={{ color: C.text }}>{p.project}</h2>
            <div className="mt-1 flex items-center gap-1 text-sm" style={{ color: C.sub }}><MapPin size={14} /> {p.location}</div>
            <div className="my-4 text-3xl font-extrabold" style={{ color: BRAND.royal }}>{money(p.price)}</div>
            <div className="rounded-xl p-3 text-sm" style={{ background: BRAND.gold + "14", color: "#9a7510" }}>
              Installments from <b>{money(Math.round(p.price * 0.012))}</b>/mo · 15% down payment
            </div>
            <GoldBtn C={C}><Phone size={16} /> Contact agent</GoldBtn>
          </Card>

          <Card C={C} className="p-5">
            <h3 className="mb-4 font-bold" style={{ color: C.text }}>History</h3>
            <div className="space-y-4">
              {timeline.map(([label, date, c], i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className="h-3 w-3 rounded-full" style={{ background: c }} />
                    {i < timeline.length - 1 && <span className="mt-1 w-px flex-1" style={{ background: C.border }} />}
                  </div>
                  <div className="-mt-0.5">
                    <div className="text-sm font-semibold" style={{ color: C.text }}>{label}</div>
                    <div className="text-xs" style={{ color: C.sub }}>{date}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------- CRM ----------------------------------- */
function CRM({ C }) {
  const [leads, setLeads] = useState(initialLeads);
  const [drag, setDrag] = useState(null);
  const colColor = { "New Inquiry": STATUS["New Launch"], Qualified: BRAND.gold, "Site Visit": STATUS.Reserved, "Offer Sent": "#8B5CF6", Closed: STATUS.Available };

  const onDrop = (col) => {
    if (!drag) return;
    setLeads((prev) => {
      const next = {};
      for (const c of KCOLS) next[c] = prev[c].filter((l) => l.id !== drag.id);
      next[col] = [...next[col], drag];
      return next;
    });
    setDrag(null);
  };
  return (
    <div className="fade-in">
      <PageHead C={C} title="Leads Pipeline" sub="Drag a card between stages to update its status"
        action={<GoldBtn C={C}><Plus size={16} /> New lead</GoldBtn>} />
      <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-5">
        {KCOLS.map((col) => (
          <div key={col} onDragOver={(e) => e.preventDefault()} onDrop={() => onDrop(col)}
            className="rounded-2xl border p-3" style={{ background: C.card, borderColor: C.border }}>
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: colColor[col] }} />
                <span className="text-sm font-bold" style={{ color: C.text }}>{col}</span>
              </div>
              <span className="rounded-full px-2 py-0.5 text-xs font-semibold" style={{ background: C.soft, color: C.sub }}>{leads[col].length}</span>
            </div>
            <div className="space-y-2.5 min-h-12">
              {leads[col].map((l) => (
                <div key={l.id} draggable onDragStart={() => setDrag(l)} onDragEnd={() => setDrag(null)}
                  className="cursor-grab rounded-xl border p-3 transition active:cursor-grabbing"
                  style={{ background: C.soft, borderColor: C.border, opacity: drag?.id === l.id ? 0.4 : 1 }}>
                  <div className="flex items-center gap-2">
                    <Avatar hue={(l.name.charCodeAt(0) * 7) % 360} name={l.name} size={30} />
                    <span className="text-sm font-semibold" style={{ color: C.text }}>{l.name}</span>
                  </div>
                  <div className="mt-2 text-xs" style={{ color: C.sub }}>{l.project}</div>
                  <div className="mt-1 text-sm font-bold" style={{ color: BRAND.royal }}>{money(l.value)}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------- clients --------------------------------- */
function Clients({ C }) {
  const stageColor = { New: STATUS["New Launch"], Qualified: BRAND.gold, "Site Visit": STATUS.Reserved, Negotiation: "#8B5CF6" };
  return (
    <div className="fade-in">
      <PageHead C={C} title="Clients" sub="Customer profiles and engagement history"
        action={<GoldBtn C={C}><Plus size={16} /> Add client</GoldBtn>} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {CLIENTS.map((c) => (
          <Card C={C} key={c.name} className="p-5 transition" style={{ cursor: "pointer" }}>
            <div className="flex items-center gap-3">
              <Avatar hue={c.hue} name={c.name} size={48} />
              <div className="min-w-0">
                <div className="font-bold" style={{ color: C.text }}>{c.name}</div>
                <span className="rounded-full px-2 py-0.5 text-xs font-semibold"
                  style={{ background: stageColor[c.stage] + "1f", color: stageColor[c.stage] }}>{c.stage}</span>
              </div>
            </div>
            <div className="mt-4 space-y-2 text-sm" style={{ color: C.sub }}>
              <div className="flex items-center gap-2"><Phone size={14} /> {c.phone}</div>
              <div className="flex items-center gap-2"><Mail size={14} /> {c.email}</div>
              <div className="flex items-center gap-2"><Home size={14} /> {c.interest}</div>
            </div>
            <div className="mt-4 flex gap-2">
              <GhostBtn C={C}><Eye size={14} /> Profile</GhostBtn>
              <GhostBtn C={C}><Calendar size={14} /> Schedule</GhostBtn>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------- agents --------------------------------- */
function Agents({ C }) {
  const sorted = [...AGENTS].sort((a, b) => b.achieved - a.achieved);
  return (
    <div className="fade-in">
      <PageHead C={C} title="Sales Team" sub="Performance, targets, and leaderboard" />
      <div className="grid gap-5 lg:grid-cols-3">
        <Card C={C} className="p-5 lg:col-span-2">
          <h3 className="mb-4 font-bold" style={{ color: C.text }}>Team members</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {AGENTS.map((a) => {
              const pct = Math.round((a.achieved / a.target) * 100);
              return (
                <div key={a.name} className="rounded-xl border p-4" style={{ borderColor: C.border, background: C.soft }}>
                  <div className="flex items-center gap-3">
                    <Avatar hue={a.hue} name={a.name} size={44} />
                    <div className="min-w-0">
                      <div className="truncate font-semibold" style={{ color: C.text }}>{a.name}</div>
                      <div className="text-xs" style={{ color: C.sub }}>{a.role}</div>
                    </div>
                  </div>
                  <div className="mt-3 flex justify-between text-xs" style={{ color: C.sub }}>
                    <span>Target ${a.achieved}M / ${a.target}M</span><span className="font-bold" style={{ color: BRAND.royal }}>{pct}%</span>
                  </div>
                  <div className="mt-1.5 h-2 rounded-full" style={{ background: C.border }}>
                    <div className="h-2 rounded-full" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${BRAND.royal}, ${BRAND.gold})` }} />
                  </div>
                  <div className="mt-2 text-xs" style={{ color: C.sub }}>Conversion <b style={{ color: C.text }}>{a.conv}%</b></div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card C={C} className="p-5">
          <div className="mb-4 flex items-center gap-2"><Trophy size={18} color={BRAND.gold} /><h3 className="font-bold" style={{ color: C.text }}>Leaderboard</h3></div>
          <div className="space-y-2">
            {sorted.map((a, i) => (
              <div key={a.name} className="flex items-center gap-3 rounded-xl p-2.5"
                style={{ background: i === 0 ? BRAND.gold + "14" : "transparent" }}>
                <span className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white"
                  style={{ background: i === 0 ? BRAND.gold : i < 3 ? BRAND.royal : C.sub }}>{i + 1}</span>
                <Avatar hue={a.hue} name={a.name} size={32} />
                <div className="min-w-0 flex-1"><div className="truncate text-sm font-semibold" style={{ color: C.text }}>{a.name}</div></div>
                <span className="text-sm font-bold" style={{ color: BRAND.royal }}>${a.achieved}M</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

/* -------------------------------- deals ---------------------------------- */
function Deals({ C }) {
  const deals = [
    ["Ahmed Farouk", "Penthouse · The Address", 2100000, "Pending"],
    ["Mona Khalil", "Villa · Royal Gardens", 1600000, "Paid"],
    ["Saleh Murad", "Apartment · Skyline Tower", 960000, "Paid"],
    ["Dina Magdy", "Townhouse · Royal Gardens", 880000, "Overdue"],
  ];
  const pc = { Paid: STATUS.Available, Pending: STATUS.Reserved, Overdue: STATUS.Sold };
  return (
    <div className="fade-in">
      <PageHead C={C} title="Sales & Contracts" sub="Active deals and signed contracts"
        action={<GoldBtn C={C}><Download size={16} /> Export PDF</GoldBtn>} />
      <Card C={C} className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr style={{ color: C.sub, borderBottom: `1px solid ${C.border}` }}>
              {["Client", "Property", "Deal value", "Payment", ""].map((h) => (
                <th key={h} className="px-4 py-3 text-start text-xs font-semibold uppercase tracking-wide">{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {deals.map(([client, prop, val, pay], i) => (
                <tr key={i} style={{ borderBottom: `1px solid ${C.border}`, color: C.text }}>
                  <td className="px-4 py-3"><div className="flex items-center gap-2"><Avatar hue={(i * 70) % 360} name={client} size={32} /><span className="font-semibold">{client}</span></div></td>
                  <td className="whitespace-nowrap px-4 py-3" style={{ color: C.sub }}>{prop}</td>
                  <td className="px-4 py-3 font-bold">{money(val)}</td>
                  <td className="px-4 py-3"><span className="rounded-full px-2.5 py-1 text-xs font-semibold" style={{ background: pc[pay] + "1f", color: pc[pay] }}>{pay}</span></td>
                  <td className="px-4 py-3"><GhostBtn C={C}><FileText size={14} /> Contract</GhostBtn></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

/* -------------------------- generic placeholder -------------------------- */
function Placeholder({ C, icon: Icon, title, sub, points }) {
  return (
    <div className="fade-in">
      <PageHead C={C} title={title} sub={sub} />
      <Card C={C} className="flex flex-col items-center justify-center p-16 text-center">
        <div className="rounded-2xl p-4" style={{ background: BRAND.royal + "12", color: BRAND.royal }}><Icon size={32} /></div>
        <h3 className="mt-4 text-lg font-bold" style={{ color: C.text }}>{title} module</h3>
        <p className="mt-1 max-w-md text-sm" style={{ color: C.sub }}>This module is wired into ROAYA's navigation and ready for backend integration.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {points.map((p) => <span key={p} className="rounded-full px-3 py-1 text-xs font-medium" style={{ background: C.soft, color: C.sub }}>{p}</span>)}
        </div>
      </Card>
    </div>
  );
}

/* ------------------------------- settings -------------------------------- */
function SettingsPage({ C, dark, setDark, lang, setLang }) {
  const Toggle = ({ on, onClick }) => (
    <button onClick={onClick} className="relative h-6 w-11 rounded-full transition"
      style={{ background: on ? BRAND.royal : C.border }}>
      <span className="absolute top-0.5 h-5 w-5 rounded-full bg-white transition" style={{ left: on ? 22 : 2 }} />
    </button>
  );
  const Row = ({ title, desc, control }) => (
    <div className="flex items-center justify-between py-4" style={{ borderBottom: `1px solid ${C.border}` }}>
      <div><div className="text-sm font-semibold" style={{ color: C.text }}>{title}</div><div className="text-xs" style={{ color: C.sub }}>{desc}</div></div>
      {control}
    </div>
  );
  return (
    <div className="fade-in">
      <PageHead C={C} title="Settings" sub="Company profile, users, and preferences" />
      <div className="grid gap-5 lg:grid-cols-3">
        <Card C={C} className="p-5 lg:col-span-2">
          <h3 className="font-bold" style={{ color: C.text }}>Company profile</h3>
          <div className="mt-4 flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl" style={{ background: BRAND.royal + "12" }}><Logo C={C} size={30} /></div>
            <div><div className="font-semibold" style={{ color: C.text }}>ROAYA Developments</div><div className="text-sm" style={{ color: C.sub }}>Riyadh · Saudi Arabia · wsla.io</div></div>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field C={C} icon={Building2} label="Company name" placeholder="ROAYA Developments" />
            <Field C={C} icon={MapPin} label="Headquarters" placeholder="Riyadh, KSA" />
            <Field C={C} icon={Mail} label="Email" placeholder="info@wsla.io" />
            <Field C={C} icon={Phone} label="Phone" placeholder="0590035367" />
          </div>
          <div className="mt-5"><GoldBtn C={C}><CheckCircle2 size={16} /> Save changes</GoldBtn></div>
        </Card>

        <Card C={C} className="p-5">
          <h3 className="mb-1 font-bold" style={{ color: C.text }}>Preferences</h3>
          <Row title="Dark mode" desc="Switch the workspace theme" control={<Toggle on={dark} onClick={() => setDark((v) => !v)} />} />
          <Row title="Language" desc="Interface language"
            control={<button onClick={() => setLang(lang === "en" ? "ar" : "en")}
              className="rounded-lg px-3 py-1.5 text-sm font-semibold text-white" style={{ background: BRAND.royal }}>{lang === "en" ? "English" : "العربية"}</button>} />
          <Row title="Notifications" desc="Lead, visit & payment alerts" control={<Toggle on={true} onClick={() => {}} />} />
          <h3 className="mb-1 mt-5 font-bold" style={{ color: C.text }}>Roles</h3>
          {["Super Admin", "Sales Manager", "Sales Agent", "Marketing Manager"].map((r) => (
            <div key={r} className="flex items-center gap-2 py-2 text-sm" style={{ color: C.sub }}>
              <CheckCircle2 size={15} color={STATUS.Available} /> {r}
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

/* --------------------------------- app ----------------------------------- */
export default function App() {
  const [dark, setDark] = useState(false);
  const [lang, setLang] = useState("en");
  const [authed, setAuthed] = useState(false);
  const [route, setRoute] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeProp, setActiveProp] = useState(null);

  const C = tokens(dark);
  const t = DICT[lang];

  useEffect(() => {
    const id = "roaya-fonts";
    if (!document.getElementById(id)) {
      const link = document.createElement("link");
      link.id = id; link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Cairo:wght@400;600;700;800&display=swap";
      document.head.appendChild(link);
    }
  }, []);

  const openProp = (p) => { setActiveProp(p); setRoute("property"); };

  if (!authed) {
    return (
      <div dir={t.dir} style={{ fontFamily: t.font }}>
        <style>{keyframes}</style>
        <Login C={C} t={t} onLogin={() => setAuthed(true)} />
      </div>
    );
  }

  const Page = () => {
    switch (route) {
      case "dashboard": return <Dashboard C={C} dark={dark} />;
      case "properties": return <Properties C={C} onOpen={openProp} />;
      case "property": return <PropertyDetail C={C} p={activeProp} onBack={() => setRoute("properties")} />;
      case "crm": return <CRM C={C} />;
      case "clients": return <Clients C={C} />;
      case "agents": return <Agents C={C} />;
      case "deals": return <Deals C={C} />;
      case "meetings": return <Placeholder C={C} icon={CalendarDays} title="Meetings & Site Visits" sub="Schedule and track property viewings" points={["Daily view", "Weekly view", "Monthly calendar", "Assign agents", "Visit notes"]} />;
      case "marketing": return <Placeholder C={C} icon={Megaphone} title="Marketing" sub="Campaigns, ads, and lead sources" points={["Facebook Ads", "Google Ads", "Property portals", "Campaign ROI", "Budget tracking"]} />;
      case "reports": return <Placeholder C={C} icon={BarChart3} title="Reports & Analytics" sub="Exportable performance reports" points={["Sales reports", "Agent performance", "Availability", "Lead conversion"]} />;
      case "settings": return <SettingsPage C={C} dark={dark} setDark={setDark} lang={lang} setLang={setLang} />;
      default: return <Dashboard C={C} dark={dark} />;
    }
  };

  return (
    <div dir={t.dir} style={{ fontFamily: t.font, background: C.bg, minHeight: "100vh" }}>
      <style>{keyframes}</style>
      <div className="flex">
        <Sidebar C={C} t={t} route={route === "property" ? "properties" : route} setRoute={setRoute}
          collapsed={collapsed} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar C={C} t={t} dark={dark} setDark={setDark} lang={lang} setLang={setLang}
            collapsed={collapsed} setCollapsed={setCollapsed} setMobileOpen={setMobileOpen}
            route={route} onLogout={() => setAuthed(false)} />
          <main className="flex-1 p-4 sm:p-6"><Page /></main>
        </div>
      </div>
    </div>
  );
}

const keyframes = `
  .fade-in { animation: fadeIn .4s ease both; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
  * { -webkit-tap-highlight-color: transparent; }
  ::-webkit-scrollbar { width: 8px; height: 8px; }
  ::-webkit-scrollbar-thumb { background: rgba(120,130,150,.3); border-radius: 8px; }
`;
