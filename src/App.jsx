import { useState, useEffect, useRef } from "react";

/* ═══════════════════════════════════════════════════════════════
   📦 КОНФИГУРАЦИЯ — ВСЕ ДАННЫЕ В ОДНОМ МЕСТЕ
   ═══════════════════════════════════════════════════════════════ */

const CFG = {
  name: "КаргоЭкспресс",
  short: "КЭ",
  tagline: "Грузоперевозки в Астану",
  heroHead: "Ваш груз —\nв Астану за 24 часа",
  heroSub: "Ежедневные отправления из Алматы в Астану. Полная сохранность, страхование, отслеживание в реальном времени. От 1 кг до 20 тонн.",

  phone: "+7 (727) 333-44-55",
  whatsapp: "77273334455",
  email: "info@cargoexpress.kz",
  address: "г. Алматы, ул. Толе би 304/1, склад №7",
  addressAstana: "г. Астана, пр. Тлендиева 15, склад №3",
  workHours: "Пн–Сб: 8:00–20:00 | Вс: 10:00–18:00",
  instagram: "https://instagram.com/cargoexpress.kz",

  // 🗺 2GIS КАРТЫ — вставьте iframe-ссылки с widget.2gis.com
  // Как получить: 2GIS → найдите место → "Поделиться" → "Виджет" → копируйте src=...
  mapAlmaty: "https://widgets.2gis.com/widget?type=firmsonmap&options=%7B%22pos%22%3A%7B%22lat%22%3A43.255%2C%22lon%22%3A76.93%2C%22zoom%22%3A16%7D%2C%22opt%22%3A%7B%22city%22%3A%22almaty%22%7D%7D",
  mapAstana: "https://widgets.2gis.com/widget?type=firmsonmap&options=%7B%22pos%22%3A%7B%22lat%22%3A51.16%2C%22lon%22%3A71.43%2C%22zoom%22%3A14%7D%2C%22opt%22%3A%7B%22city%22%3A%22astana%22%7D%7D",

  // 🖼 ФОТО — вставьте URL или оставьте пустыми
  heroImage: "",
  aboutImage: "",
  warehouseImage: "",

  /* ══ УСЛУГИ ══ */
  services: [
    { icon: "📦", title: "Сборные грузы", desc: "Доставка от 1 кг. Идеально для малого бизнеса и интернет-магазинов. Объединяем грузы для экономии.", price: "от 350 ₸/кг", image: "" },
    { icon: "🚚", title: "Отдельный транспорт", desc: "Газель, фура, рефрижератор — арендуйте полный транспорт под свой груз. Прямая доставка без перегрузок.", price: "от 180 000 ₸", image: "" },
    { icon: "📋", title: "Документы", desc: "Срочная доставка документов и посылок до 5 кг. Время в пути — от 18 часов. С курьерской доставкой по Астане.", price: "от 2 500 ₸", image: "" },
    { icon: "❄️", title: "Рефрижераторы", desc: "Перевозка скоропортящихся и термочувствительных грузов с контролем температуры от -25°C до +25°C.", price: "от 220 000 ₸", image: "" },
    { icon: "🏗️", title: "Негабаритные грузы", desc: "Перевозка крупногабаритных и тяжёлых грузов. Спецтехника, оборудование, мебель. Сопровождение по необходимости.", price: "по запросу", image: "" },
    { icon: "🛡️", title: "Страхование грузов", desc: "Полная страховка груза на всё время перевозки. Компенсация в случае утраты или повреждения — 100%.", price: "0.5% от стоимости", image: "" },
  ],

  /* ══ ПРЕИМУЩЕСТВА ══ */
  features: [
    { icon: "⚡", title: "24 часа", desc: "Среднее время доставки в Астану из Алматы" },
    { icon: "📍", title: "Отслеживание", desc: "Онлайн-отслеживание груза в реальном времени" },
    { icon: "🛡️", title: "Страхование", desc: "Все грузы застрахованы — 100% компенсация" },
    { icon: "💼", title: "Документы", desc: "Полный пакет: договор, накладные, счета-фактуры" },
    { icon: "🌐", title: "По всему КЗ", desc: "Доставка в любую точку Казахстана и стран СНГ" },
    { icon: "💰", title: "Прозрачные цены", desc: "Никаких скрытых платежей. Точная стоимость заранее" },
  ],

  /* ══ ТАРИФЫ ══ */
  tariffs: [
    {
      name: "Эконом",
      desc: "Сборный груз с попутной доставкой",
      time: "48-72 часа",
      price: "от 350 ₸/кг",
      color: "#64748B",
      features: ["Доставка до склада", "Страхование 100%", "Отслеживание онлайн", "Уведомления о статусе"],
      pop: false,
    },
    {
      name: "Стандарт",
      desc: "Оптимальный вариант для большинства грузов",
      time: "24-36 часов",
      price: "от 500 ₸/кг",
      color: "#3B82F6",
      features: ["Доставка до склада", "Страхование 100%", "Отслеживание онлайн", "SMS-уведомления", "Приоритетная погрузка"],
      pop: true,
    },
    {
      name: "Экспресс",
      desc: "Срочная доставка — отправление в день обращения",
      time: "до 18 часов",
      price: "от 750 ₸/кг",
      color: "#EF4444",
      features: ["Доставка до двери", "Страхование 100%", "Отслеживание онлайн", "Звонок при отправлении и прибытии", "Приоритет №1", "Индивидуальный менеджер"],
      pop: false,
    },
  ],

  /* ══ КАК МЫ РАБОТАЕМ ══ */
  process: [
    { num: "01", title: "Заявка", desc: "Оставьте заявку через WhatsApp, по телефону или на сайте. Менеджер свяжется в течение 15 минут." },
    { num: "02", title: "Расчёт", desc: "Рассчитываем точную стоимость по весу, объёму и срочности. Никаких скрытых платежей." },
    { num: "03", title: "Забор груза", desc: "Забираем груз с вашего адреса в Алматы или принимаем на нашем складе. Упаковка по необходимости." },
    { num: "04", title: "Доставка", desc: "Транспортировка с отслеживанием. Уведомления на каждом этапе. Передача груза получателю в Астане." },
  ],

  /* ══ ОТЗЫВЫ ══ */
  reviews: [
    { name: "Алмас Турсынов", company: "ТОО \"СтройКомплект\"", rating: 5, text: "Работаем с КаргоЭкспресс уже 2 года. Грузы всегда приходят вовремя и в целости. Документооборот настроен идеально, бухгалтерия довольна.", date: "Март 2026" },
    { name: "Айгерим К.", company: "Интернет-магазин", rating: 5, text: "Отправляю заказы клиентам в Астану ежедневно. Сборные грузы — это моя жизнь. Цены адекватные, доставка стабильно за сутки.", date: "Февраль 2026" },
    { name: "Виктор Соколов", company: "ИП", rating: 5, text: "Возили рефрижератор с продуктами — температура держалась идеально, всё прибыло свежим. Менеджер на связи 24/7. Рекомендую!", date: "Январь 2026" },
    { name: "Дина М.", company: "Частный заказчик", rating: 4, text: "Перевозила мебель при переезде в Астану. Всё аккуратно упаковали, ничего не повредилось. Единственное — забрали чуть позже оговорённого.", date: "Декабрь 2025" },
    { name: "Нурлан Б.", company: "ТОО \"АвтоДеталь\"", rating: 5, text: "Срочная доставка автозапчастей — наш хлеб. Экспресс-тариф ни разу не подвёл. 18 часов от двери до двери — это реально круто.", date: "Декабрь 2025" },
    { name: "Ержан А.", company: "ООО \"МедТехника\"", rating: 5, text: "Возим медицинское оборудование — груз дорогой и хрупкий. Страхование, аккуратная погрузка, опытные водители. Доверяем полностью.", date: "Ноябрь 2025" },
  ],

  /* ══ FAQ ══ */
  faq: [
    { q: "Как рассчитывается стоимость доставки?", a: "Стоимость зависит от веса, объёма груза и выбранного тарифа. Минимальный тариф — по весу (от 350 ₸/кг). Точную стоимость рассчитываем после получения параметров груза." },
    { q: "Какие сроки доставки в Астану?", a: "Экспресс — до 18 часов, Стандарт — 24-36 часов, Эконом — 48-72 часа. Отправления ежедневно из Алматы в 18:00." },
    { q: "Что делать, если груз повредился или потерялся?", a: "Все наши грузы застрахованы на 100%. В случае повреждения или утраты компенсируем полную стоимость согласно описи. Случаи рассматриваем в течение 3 рабочих дней." },
    { q: "Можно ли отправить хрупкий или ценный груз?", a: "Да, мы перевозим любые грузы — от документов до промышленного оборудования. Для хрупких грузов предлагаем профессиональную упаковку и аккуратную погрузку." },
    { q: "Работаете ли с юридическими лицами?", a: "Да, работаем с ИП и ТОО. Предоставляем полный пакет документов: договор, акты, счета-фактуры с НДС, ЭСФ. Возможна оплата по безналичному расчёту." },
    { q: "Как отследить груз?", a: "После приёма груза мы отправляем номер отслеживания в SMS и WhatsApp. Вы можете в любой момент написать менеджеру и узнать актуальный статус." },
    { q: "Доставляете ли в другие города Казахстана?", a: "Основное направление — Астана, но также работаем по всему Казахстану и в страны СНГ. Уточните маршрут у менеджера." },
  ],
};

/* ═══════════════════════════════════════════════════════════════
   🎨 ЦВЕТА — ПРЕМИАЛЬНАЯ КОРПОРАТИВНАЯ ПАЛИТРА
   ═══════════════════════════════════════════════════════════════ */
const CL = {
  // основные
  bg: "#0B1220",         // глубокий тёмно-синий
  bg2: "#0F172A",        // вторичный тёмный
  bg3: "#1E293B",        // карточки на тёмном
  surface: "#FFFFFF",
  surfaceAlt: "#F8FAFC",
  surfaceBlue: "#F0F9FF",

  // текст
  txtL: "#FFFFFF",
  txtL2: "rgba(255,255,255,0.72)",
  txtL3: "rgba(255,255,255,0.5)",
  txt: "#0F172A",
  txtMut: "#475569",
  txtLt: "#94A3B8",

  // акцент — корпоративный синий
  pri: "#2563EB",
  priDk: "#1D4ED8",
  priLt: "#3B82F6",
  priVL: "#DBEAFE",

  // вспомогательные
  border: "#E2E8F0",
  borderDk: "rgba(255,255,255,0.08)",
  borderDkH: "rgba(59,130,246,0.4)",

  green: "#10B981",
  red: "#EF4444",
  gold: "#F59E0B",
  amber: "#FCD34D",
};

/* ═══════════════════════════════════════════════════════════════
   🧩 УТИЛИТЫ
   ═══════════════════════════════════════════════════════════════ */

function FadeIn({ children, d = 0 }) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); o.disconnect(); } }, { threshold: 0.08 });
    o.observe(el);
    return () => o.disconnect();
  }, []);
  return <div ref={ref} style={{ opacity: v ? 1 : 0, transform: v ? "translateY(0)" : "translateY(20px)", transition: `all 0.6s ease ${d}s` }}>{children}</div>;
}

function Stars({ n }) {
  return <div style={{ display: "flex", gap: 2 }}>{Array.from({ length: 5 }, (_, i) => <span key={i} style={{ color: i < n ? CL.gold : "#CBD5E1", fontSize: 15 }}>★</span>)}</div>;
}

function Btn({ children, href, onClick, variant = "primary", style: s = {} }) {
  const base = { display: "inline-flex", alignItems: "center", gap: 8, padding: "14px 30px", borderRadius: 8, fontWeight: 600, fontSize: 14, cursor: "pointer", transition: "all 0.3s", textDecoration: "none", border: "none", letterSpacing: 0.3 };
  const styles = variant === "primary"
    ? { ...base, background: CL.pri, color: "#fff", ...s }
    : variant === "outline"
    ? { ...base, background: "transparent", color: CL.pri, border: `1.5px solid ${CL.pri}`, ...s }
    : variant === "white"
    ? { ...base, background: "#fff", color: CL.pri, ...s }
    : { ...base, background: "transparent", color: CL.txtL, border: `1.5px solid rgba(255,255,255,0.25)`, ...s };
  const hv = {
    onMouseEnter: e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(37,99,235,0.3)"; },
    onMouseLeave: e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; },
  };
  if (href) return <a href={href} target="_blank" rel="noreferrer" style={styles} {...hv}>{children}</a>;
  return <button onClick={onClick} style={styles} {...hv}>{children}</button>;
}

function Img({ src, alt, style, icon = "🚚" }) {
  if (src) return <img src={src} alt={alt} style={{ objectFit: "cover", display: "block", ...style }} />;
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", background: `linear-gradient(135deg, ${CL.surfaceBlue}, ${CL.priVL})`, flexDirection: "column", gap: 6, ...style }}>
      <span style={{ fontSize: 38, opacity: 0.5 }}>{icon}</span>
      <span style={{ fontSize: 10, color: CL.priDk, letterSpacing: 1, textTransform: "uppercase", fontWeight: 600 }}>Фото</span>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   🧭 НАВИГАЦИЯ
   ═══════════════════════════════════════════════════════════════ */
function Nav({ pg, go }) {
  const [open, setOpen] = useState(false);
  const [sc, setSc] = useState(false);
  useEffect(() => { const h = () => setSc(window.scrollY > 30); window.addEventListener("scroll", h); return () => window.removeEventListener("scroll", h); }, []);
  const links = [["home", "Главная"], ["services", "Услуги"], ["tariffs", "Тарифы"], ["howitworks", "Как работаем"], ["reviews", "Отзывы"], ["faq", "FAQ"], ["contacts", "Контакты"]];
  const nav = p => { go(p); setOpen(false); window.scrollTo(0, 0); };

  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, background: sc ? "rgba(255,255,255,0.97)" : "rgba(255,255,255,0.9)", backdropFilter: "blur(16px)", boxShadow: sc ? "0 1px 20px rgba(0,0,0,0.06)" : "none", borderBottom: sc ? `1px solid ${CL.border}` : "1px solid transparent", transition: "all 0.3s" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: sc ? 64 : 76, transition: "height 0.3s" }}>
        <div onClick={() => nav("home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 42, height: 42, borderRadius: 8, background: `linear-gradient(135deg, ${CL.pri}, ${CL.priDk})`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: "#fff", fontSize: 16, letterSpacing: 0.5, boxShadow: "0 4px 12px rgba(37,99,235,0.3)" }}>{CFG.short}</div>
          <div>
            <div style={{ color: CL.txt, fontWeight: 700, fontSize: 16, letterSpacing: 0.3 }}>{CFG.name}</div>
            <div style={{ color: CL.txtLt, fontSize: 11, letterSpacing: 0.5 }}>Алматы → Астана</div>
          </div>
        </div>
        <div className="dsk">
          {links.map(([id, lb]) => (
            <button key={id} onClick={() => nav(id)} style={{ background: "none", border: "none", color: pg === id ? CL.pri : CL.txtMut, fontWeight: pg === id ? 600 : 500, cursor: "pointer", padding: "10px 14px", fontSize: 14, transition: "color 0.2s", position: "relative" }}>
              {lb}
              {pg === id && <span style={{ position: "absolute", bottom: -2, left: "20%", right: "20%", height: 2, background: CL.pri, borderRadius: 2 }} />}
            </button>
          ))}
        </div>
        <div className="dsk-cta">
          <Btn href={`https://wa.me/${CFG.whatsapp}?text=Здравствуйте! Хочу рассчитать доставку.`} style={{ padding: "10px 20px", fontSize: 13 }}>📋 Заявка</Btn>
        </div>
        <button className="mob" onClick={() => setOpen(!open)} style={{ background: "none", border: "none", fontSize: 26, cursor: "pointer", color: CL.txt, padding: 8 }}>{open ? "✕" : "☰"}</button>
      </div>
      {open && (
        <div style={{ background: "#fff", borderTop: `1px solid ${CL.border}`, padding: "12px 24px 20px" }}>
          {links.map(([id, lb]) => (
            <button key={id} onClick={() => nav(id)} style={{ display: "block", width: "100%", textAlign: "left", background: "none", border: "none", color: pg === id ? CL.pri : CL.txt, fontWeight: pg === id ? 600 : 500, cursor: "pointer", padding: "14px 0", fontSize: 15, borderBottom: `1px solid ${CL.border}` }}>{lb}</button>
          ))}
          <div style={{ marginTop: 16 }}><Btn href={`https://wa.me/${CFG.whatsapp}`} style={{ width: "100%", justifyContent: "center" }}>📋 Оставить заявку</Btn></div>
        </div>
      )}
    </nav>
  );
}

/* ═══ ФУТЕР ═══ */
function Footer({ go }) {
  const nav = p => { go(p); window.scrollTo(0, 0); };
  return (
    <footer style={{ background: CL.bg, color: CL.txtL2, padding: "60px 24px 30px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 40 }}>
        <div style={{ maxWidth: 280 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ width: 42, height: 42, borderRadius: 8, background: `linear-gradient(135deg, ${CL.pri}, ${CL.priDk})`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: "#fff", fontSize: 16 }}>{CFG.short}</div>
            <div>
              <div style={{ color: CL.txtL, fontWeight: 700, fontSize: 16 }}>{CFG.name}</div>
              <div style={{ color: CL.txtL3, fontSize: 11 }}>Алматы → Астана</div>
            </div>
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.7, color: CL.txtL3 }}>Надёжные грузоперевозки в Астану ежедневно. Полная сохранность, страхование, документооборот.</p>
        </div>
        <div>
          <h4 style={{ color: CL.txtL, marginBottom: 16, fontSize: 13, fontWeight: 600 }}>Навигация</h4>
          {[["home","Главная"],["services","Услуги"],["tariffs","Тарифы"],["reviews","Отзывы"],["contacts","Контакты"]].map(([k, v]) => (
            <button key={k} onClick={() => nav(k)} style={{ display: "block", background: "none", border: "none", color: CL.txtL3, cursor: "pointer", padding: "5px 0", fontSize: 14, textAlign: "left", transition: "color 0.2s" }} onMouseEnter={e => e.target.style.color = CL.priLt} onMouseLeave={e => e.target.style.color = CL.txtL3}>{v}</button>
          ))}
        </div>
        <div>
          <h4 style={{ color: CL.txtL, marginBottom: 16, fontSize: 13, fontWeight: 600 }}>Алматы</h4>
          <p style={{ fontSize: 13, marginBottom: 6, color: CL.txtL3 }}>📞 {CFG.phone}</p>
          <p style={{ fontSize: 13, marginBottom: 6, color: CL.txtL3 }}>📍 {CFG.address}</p>
          <p style={{ fontSize: 13, color: CL.txtL3 }}>🕐 {CFG.workHours}</p>
        </div>
        <div>
          <h4 style={{ color: CL.txtL, marginBottom: 16, fontSize: 13, fontWeight: 600 }}>Астана</h4>
          <p style={{ fontSize: 13, marginBottom: 6, color: CL.txtL3 }}>📍 {CFG.addressAstana}</p>
          <p style={{ fontSize: 13, marginBottom: 6, color: CL.txtL3 }}>✉️ {CFG.email}</p>
          <p style={{ fontSize: 13, color: CL.txtL3 }}>💬 WhatsApp 24/7</p>
        </div>
      </div>
      <div style={{ maxWidth: 1280, margin: "40px auto 0", paddingTop: 24, borderTop: `1px solid ${CL.borderDk}`, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, fontSize: 12, color: CL.txtL3 }}>
        <span>© {new Date().getFullYear()} {CFG.name}. Все права защищены.</span>
        <span>Лицензированный перевозчик • БИН 000000000000</span>
      </div>
    </footer>
  );
}

/* ═══ WHATSAPP ═══ */
function WA() {
  return (
    <a href={`https://wa.me/${CFG.whatsapp}?text=Здравствуйте! Хочу рассчитать доставку в Астану.`} target="_blank" rel="noreferrer" style={{ position: "fixed", bottom: 24, right: 24, zIndex: 999, width: 58, height: 58, borderRadius: "50%", background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 20px rgba(37,211,102,0.45)", transition: "transform 0.3s", animation: "wap 2s infinite" }} onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"} onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="#fff"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
    </a>
  );
}

/* ═══════════════════════════════════════════════════════════════
   📄 ГЛАВНАЯ
   ═══════════════════════════════════════════════════════════════ */

function Home({ go }) {
  return (
    <div>
      {/* HERO */}
      <section style={{ minHeight: "100vh", background: CFG.heroImage ? `linear-gradient(rgba(11,18,32,0.85), rgba(15,23,42,0.95)), url(${CFG.heroImage}) center/cover` : `linear-gradient(135deg, ${CL.bg} 0%, ${CL.bg2} 60%, ${CL.bg3} 100%)`, display: "flex", alignItems: "center", padding: "100px 24px 60px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "5%", right: "-5%", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(59,130,246,0.12), transparent 70%)", filter: "blur(60px)" }} />
        <div style={{ position: "absolute", bottom: "-10%", left: "-5%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(37,99,235,0.08), transparent 70%)", filter: "blur(80px)" }} />

        <div style={{ maxWidth: 1280, margin: "0 auto", width: "100%", position: "relative", zIndex: 1 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 60, alignItems: "center" }} className="hero-grid">
            <div>
              <FadeIn>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "rgba(59,130,246,0.12)", border: `1px solid ${CL.borderDkH}`, color: CL.priLt, padding: "8px 18px", borderRadius: 30, fontSize: 12, fontWeight: 600, marginBottom: 28, letterSpacing: 1 }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: CL.green, animation: "pulse 2s infinite" }} /> Отправление сегодня в 18:00
                </div>
              </FadeIn>
              <FadeIn d={0.1}><h1 style={{ fontSize: "clamp(36px, 6vw, 64px)", color: CL.txtL, fontWeight: 800, lineHeight: 1.05, marginBottom: 24, whiteSpace: "pre-line", letterSpacing: -1.5 }}>{CFG.heroHead}</h1></FadeIn>
              <FadeIn d={0.2}><p style={{ fontSize: "clamp(15px, 2vw, 18px)", color: CL.txtL2, lineHeight: 1.7, maxWidth: 560, marginBottom: 36 }}>{CFG.heroSub}</p></FadeIn>
              <FadeIn d={0.3}>
                <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                  <Btn href={`https://wa.me/${CFG.whatsapp}?text=Хочу рассчитать доставку в Астану`}>📋 Рассчитать доставку</Btn>
                  <Btn variant="ghost" onClick={() => { go("tariffs"); window.scrollTo(0, 0); }}>Тарифы →</Btn>
                </div>
              </FadeIn>
            </div>

            {/* Карточка маршрута */}
            <FadeIn d={0.2}>
              <div style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(20px)", border: `1px solid ${CL.borderDk}`, borderRadius: 16, padding: 28 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
                  <div style={{ fontSize: 11, color: CL.txtL3, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase" }}>Маршрут</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, color: CL.green, fontSize: 12, fontWeight: 600 }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: CL.green, animation: "pulse 2s infinite" }} /> Активен
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 6 }}>
                    <div style={{ width: 14, height: 14, borderRadius: "50%", background: CL.priLt, boxShadow: `0 0 0 4px rgba(59,130,246,0.2)` }} />
                    <div style={{ width: 2, height: 60, background: `linear-gradient(180deg, ${CL.priLt}, ${CL.gold})`, margin: "4px 0" }} />
                    <div style={{ width: 14, height: 14, borderRadius: "50%", background: CL.gold, boxShadow: `0 0 0 4px rgba(245,158,11,0.2)` }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ marginBottom: 24 }}>
                      <div style={{ fontSize: 11, color: CL.txtL3, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>Откуда</div>
                      <div style={{ fontSize: 22, color: CL.txtL, fontWeight: 700, marginBottom: 4 }}>Алматы</div>
                      <div style={{ fontSize: 12, color: CL.txtL3 }}>Отправление 18:00 ежедневно</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 11, color: CL.txtL3, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>Куда</div>
                      <div style={{ fontSize: 22, color: CL.txtL, fontWeight: 700, marginBottom: 4 }}>Астана</div>
                      <div style={{ fontSize: 12, color: CL.txtL3 }}>Прибытие до 18:00 след. дня</div>
                    </div>
                  </div>
                </div>
                <div style={{ marginTop: 24, paddingTop: 24, borderTop: `1px solid ${CL.borderDk}`, display: "flex", justifyContent: "space-between", gap: 12 }}>
                  <div><div style={{ fontSize: 11, color: CL.txtL3, marginBottom: 4 }}>Расстояние</div><div style={{ fontSize: 16, color: CL.txtL, fontWeight: 700 }}>1 213 км</div></div>
                  <div><div style={{ fontSize: 11, color: CL.txtL3, marginBottom: 4 }}>В пути</div><div style={{ fontSize: 16, color: CL.txtL, fontWeight: 700 }}>~24 часа</div></div>
                  <div><div style={{ fontSize: 11, color: CL.txtL3, marginBottom: 4 }}>От</div><div style={{ fontSize: 16, color: CL.priLt, fontWeight: 700 }}>350 ₸/кг</div></div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* СТАТИСТИКА */}
      <section style={{ padding: "0 24px", marginTop: -50, position: "relative", zIndex: 2 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", background: CL.surface, borderRadius: 12, boxShadow: "0 20px 60px rgba(0,0,0,0.15)", padding: "32px 28px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 24 }}>
          {[["8 лет", "на рынке"], ["50 000+", "доставок"], ["98%", "вовремя"], ["4.9 ★", "рейтинг"]].map(([n, l], i) => (
            <FadeIn key={i} d={i * 0.08}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 30, fontWeight: 800, color: CL.pri, marginBottom: 4, letterSpacing: -1 }}>{n}</div>
                <div style={{ fontSize: 12, color: CL.txtMut, letterSpacing: 1, textTransform: "uppercase", fontWeight: 500 }}>{l}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ПРЕИМУЩЕСТВА */}
      <section style={{ padding: "100px 24px 80px", background: CL.surface }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <FadeIn><div style={{ fontSize: 12, color: CL.pri, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12, textAlign: "center" }}>Почему мы</div></FadeIn>
          <FadeIn d={0.1}><h2 style={{ textAlign: "center", fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: CL.txt, marginBottom: 12, letterSpacing: -0.5 }}>Преимущества работы с нами</h2></FadeIn>
          <FadeIn d={0.15}><p style={{ textAlign: "center", color: CL.txtMut, marginBottom: 56, fontSize: 16, maxWidth: 600, margin: "0 auto 56px" }}>Что получают наши клиенты, выбирая КаргоЭкспресс</p></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {CFG.features.map((f, i) => (
              <FadeIn key={i} d={i * 0.05}>
                <div style={{ background: CL.surfaceAlt, borderRadius: 12, padding: 28, border: `1px solid ${CL.border}`, transition: "all 0.3s", height: "100%" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 14px 36px rgba(0,0,0,0.08)"; e.currentTarget.style.borderColor = CL.pri; e.currentTarget.style.background = CL.surface; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; e.currentTarget.style.borderColor = CL.border; e.currentTarget.style.background = CL.surfaceAlt; }}>
                  <div style={{ width: 52, height: 52, borderRadius: 12, background: CL.priVL, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, marginBottom: 16 }}>{f.icon}</div>
                  <h3 style={{ fontSize: 18, fontWeight: 600, color: CL.txt, marginBottom: 8 }}>{f.title}</h3>
                  <p style={{ fontSize: 14, color: CL.txtMut, lineHeight: 1.6 }}>{f.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* КАК МЫ РАБОТАЕМ */}
      <section style={{ padding: "100px 24px", background: CL.bg, color: CL.txtL, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "20%", left: "-10%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(59,130,246,0.08), transparent 70%)", filter: "blur(40px)" }} />
        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <FadeIn><div style={{ fontSize: 12, color: CL.priLt, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12, textAlign: "center" }}>Процесс</div></FadeIn>
          <FadeIn d={0.1}><h2 style={{ textAlign: "center", fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, marginBottom: 12, letterSpacing: -0.5 }}>Как мы работаем</h2></FadeIn>
          <FadeIn d={0.15}><p style={{ textAlign: "center", color: CL.txtL2, marginBottom: 56, fontSize: 16 }}>4 простых шага от заявки до доставки</p></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
            {CFG.process.map((p, i) => (
              <FadeIn key={i} d={i * 0.1}>
                <div style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${CL.borderDk}`, borderRadius: 12, padding: 28, height: "100%", position: "relative", transition: "all 0.3s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = CL.priLt; e.currentTarget.style.transform = "translateY(-4px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = CL.borderDk; e.currentTarget.style.transform = ""; }}>
                  <div style={{ fontSize: 48, fontWeight: 800, color: "transparent", WebkitTextStroke: `1px ${CL.priLt}`, marginBottom: 16, lineHeight: 1, opacity: 0.6 }}>{p.num}</div>
                  <h3 style={{ fontSize: 18, fontWeight: 600, color: CL.txtL, marginBottom: 8 }}>{p.title}</h3>
                  <p style={{ fontSize: 14, color: CL.txtL2, lineHeight: 1.6 }}>{p.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ТАРИФЫ ПРЕВЬЮ */}
      <section style={{ padding: "100px 24px", background: CL.surfaceAlt }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn><div style={{ fontSize: 12, color: CL.pri, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12, textAlign: "center" }}>Тарифы</div></FadeIn>
          <FadeIn d={0.1}><h2 style={{ textAlign: "center", fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: CL.txt, marginBottom: 12, letterSpacing: -0.5 }}>Выберите свой тариф</h2></FadeIn>
          <FadeIn d={0.15}><p style={{ textAlign: "center", color: CL.txtMut, marginBottom: 56, fontSize: 16 }}>3 варианта доставки на любой бюджет и срочность</p></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {CFG.tariffs.map((t, i) => (
              <FadeIn key={i} d={i * 0.1}>
                <div style={{ background: CL.surface, borderRadius: 14, padding: 32, border: t.pop ? `2px solid ${CL.pri}` : `1px solid ${CL.border}`, position: "relative", transition: "all 0.3s", height: "100%" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,0.08)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>
                  {t.pop && <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: CL.pri, color: "#fff", padding: "4px 16px", borderRadius: 20, fontSize: 11, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase" }}>Популярный</div>}
                  <div style={{ marginBottom: 20, marginTop: t.pop ? 8 : 0 }}>
                    <h3 style={{ fontSize: 22, fontWeight: 700, color: CL.txt, marginBottom: 4 }}>{t.name}</h3>
                    <p style={{ fontSize: 13, color: CL.txtMut, marginBottom: 12 }}>{t.desc}</p>
                    <div style={{ display: "inline-block", background: CL.surfaceAlt, padding: "4px 12px", borderRadius: 6, fontSize: 12, color: t.color, fontWeight: 600 }}>⏱ {t.time}</div>
                  </div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: t.color, marginBottom: 24, letterSpacing: -1 }}>{t.price}</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
                    {t.features.map((f, j) => (
                      <div key={j} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: CL.txt }}>
                        <span style={{ color: CL.green, fontSize: 14, fontWeight: 700 }}>✓</span>{f}
                      </div>
                    ))}
                  </div>
                  <Btn href={`https://wa.me/${CFG.whatsapp}?text=Интересует тариф «${t.name}»`} style={{ width: "100%", justifyContent: "center", background: t.pop ? CL.pri : CL.txt }}>Оформить</Btn>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ОТЗЫВЫ */}
      <section style={{ padding: "100px 24px", background: CL.surface }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <FadeIn><div style={{ fontSize: 12, color: CL.pri, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12, textAlign: "center" }}>Отзывы</div></FadeIn>
          <FadeIn d={0.1}><h2 style={{ textAlign: "center", fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: CL.txt, marginBottom: 12, letterSpacing: -0.5 }}>Нам доверяют</h2></FadeIn>
          <FadeIn d={0.15}><p style={{ textAlign: "center", color: CL.txtMut, marginBottom: 56, fontSize: 16 }}>Реальные отзывы от наших клиентов</p></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20 }}>
            {CFG.reviews.slice(0, 3).map((r, i) => (
              <FadeIn key={i} d={i * 0.08}>
                <div style={{ background: CL.surfaceAlt, borderRadius: 12, padding: 28, border: `1px solid ${CL.border}` }}>
                  <Stars n={r.rating} />
                  <p style={{ fontSize: 14, color: CL.txt, lineHeight: 1.7, margin: "16px 0", fontStyle: "italic" }}>«{r.text}»</p>
                  <div style={{ paddingTop: 14, borderTop: `1px solid ${CL.border}` }}>
                    <div style={{ fontWeight: 600, color: CL.txt, fontSize: 14, marginBottom: 2 }}>{r.name}</div>
                    <div style={{ fontSize: 12, color: CL.txtLt }}>{r.company} • {r.date}</div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn d={0.4}><div style={{ textAlign: "center", marginTop: 48 }}><Btn variant="outline" onClick={() => { go("reviews"); window.scrollTo(0, 0); }}>Все отзывы →</Btn></div></FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "100px 24px", background: `linear-gradient(135deg, ${CL.pri}, ${CL.priDk})`, color: CL.txtL, textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -100, right: -100, width: 400, height: 400, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
        <div style={{ position: "absolute", bottom: -100, left: -100, width: 400, height: 400, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
        <FadeIn>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, marginBottom: 16, letterSpacing: -0.5, position: "relative" }}>Отправьте груз сегодня</h2>
          <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 16, maxWidth: 480, margin: "0 auto 32px", position: "relative" }}>Бесплатный расчёт стоимости. Менеджер свяжется в течение 15 минут.</p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", position: "relative" }}>
            <Btn variant="white" href={`https://wa.me/${CFG.whatsapp}`}>💬 WhatsApp</Btn>
            <Btn variant="ghost" href={`tel:${CFG.phone.replace(/[\s()-]/g, "")}`}>📞 {CFG.phone}</Btn>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}

/* ═══ УСЛУГИ ═══ */
function Services() {
  return (
    <div style={{ paddingTop: 90 }}>
      <section style={{ padding: "60px 24px 80px", background: CL.surfaceAlt, minHeight: "80vh" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <FadeIn><div style={{ fontSize: 12, color: CL.pri, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>Услуги</div></FadeIn>
          <FadeIn d={0.05}><h1 style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 700, color: CL.txt, marginBottom: 12, letterSpacing: -0.5 }}>Наши услуги</h1></FadeIn>
          <FadeIn d={0.1}><p style={{ color: CL.txtMut, marginBottom: 48, fontSize: 16, maxWidth: 600 }}>От доставки документов до перевозки негабаритных грузов — найдём решение для любой задачи</p></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
            {CFG.services.map((s, i) => (
              <FadeIn key={i} d={i * 0.05}>
                <div style={{ background: CL.surface, borderRadius: 12, overflow: "hidden", border: `1px solid ${CL.border}`, transition: "all 0.3s", height: "100%" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 14px 36px rgba(0,0,0,0.08)"; e.currentTarget.style.borderColor = CL.pri; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; e.currentTarget.style.borderColor = CL.border; }}>
                  <Img src={s.image} alt={s.title} style={{ width: "100%", height: 180 }} icon={s.icon} />
                  <div style={{ padding: 26 }}>
                    <h3 style={{ fontSize: 18, fontWeight: 600, color: CL.txt, marginBottom: 8 }}>{s.title}</h3>
                    <p style={{ fontSize: 14, color: CL.txtMut, lineHeight: 1.7, marginBottom: 18 }}>{s.desc}</p>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 16, borderTop: `1px solid ${CL.border}` }}>
                      <span style={{ fontSize: 16, fontWeight: 700, color: CL.pri }}>{s.price}</span>
                      <a href={`https://wa.me/${CFG.whatsapp}?text=Интересует услуга: ${s.title}`} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: CL.pri, textDecoration: "none", padding: "8px 16px", borderRadius: 6, background: CL.priVL, fontWeight: 600, transition: "all 0.2s", letterSpacing: 0.5 }}
                        onMouseEnter={e => { e.currentTarget.style.background = CL.pri; e.currentTarget.style.color = "#fff"; }}
                        onMouseLeave={e => { e.currentTarget.style.background = CL.priVL; e.currentTarget.style.color = CL.pri; }}>Заказать →</a>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ═══ ТАРИФЫ ═══ */
function Tariffs() {
  return (
    <div style={{ paddingTop: 90 }}>
      <section style={{ padding: "60px 24px 80px", background: CL.surfaceAlt }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn><div style={{ fontSize: 12, color: CL.pri, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>Тарифы</div></FadeIn>
          <FadeIn d={0.05}><h1 style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 700, color: CL.txt, marginBottom: 12, letterSpacing: -0.5 }}>Наши тарифы</h1></FadeIn>
          <FadeIn d={0.1}><p style={{ color: CL.txtMut, marginBottom: 48, fontSize: 16, maxWidth: 600 }}>Прозрачные цены без скрытых платежей. Выберите оптимальный вариант под свой груз</p></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 22 }}>
            {CFG.tariffs.map((t, i) => (
              <FadeIn key={i} d={i * 0.1}>
                <div style={{ background: CL.surface, borderRadius: 14, padding: 36, border: t.pop ? `2px solid ${CL.pri}` : `1px solid ${CL.border}`, position: "relative", transition: "all 0.3s", height: "100%" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 18px 44px rgba(0,0,0,0.08)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>
                  {t.pop && <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: CL.pri, color: "#fff", padding: "4px 16px", borderRadius: 20, fontSize: 11, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase" }}>Популярный</div>}
                  <div style={{ marginBottom: 24, marginTop: t.pop ? 8 : 0 }}>
                    <h3 style={{ fontSize: 26, fontWeight: 700, color: CL.txt, marginBottom: 6 }}>{t.name}</h3>
                    <p style={{ fontSize: 14, color: CL.txtMut, marginBottom: 14, lineHeight: 1.5 }}>{t.desc}</p>
                    <div style={{ display: "inline-block", background: CL.surfaceAlt, padding: "5px 14px", borderRadius: 6, fontSize: 13, color: t.color, fontWeight: 600 }}>⏱ {t.time}</div>
                  </div>
                  <div style={{ fontSize: 32, fontWeight: 800, color: t.color, marginBottom: 28, letterSpacing: -1 }}>{t.price}</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 28 }}>
                    {t.features.map((f, j) => (
                      <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: 14, color: CL.txt }}>
                        <span style={{ color: CL.green, fontSize: 15, fontWeight: 700, flexShrink: 0 }}>✓</span>
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                  <Btn href={`https://wa.me/${CFG.whatsapp}?text=Хочу оформить тариф «${t.name}»`} style={{ width: "100%", justifyContent: "center", background: t.pop ? CL.pri : CL.txt }}>Оформить →</Btn>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn d={0.5}>
            <div style={{ marginTop: 48, padding: 28, background: CL.priVL, borderRadius: 12, border: `1px solid ${CL.priLt}`, textAlign: "center" }}>
              <h3 style={{ fontSize: 18, fontWeight: 600, color: CL.txt, marginBottom: 8 }}>💼 Корпоративным клиентам — индивидуальные условия</h3>
              <p style={{ fontSize: 14, color: CL.txtMut, marginBottom: 16 }}>Скидки от объёма, постоплата, выделенный менеджер</p>
              <Btn href={`https://wa.me/${CFG.whatsapp}?text=Интересуют корпоративные условия`}>Узнать условия</Btn>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

/* ═══ КАК РАБОТАЕМ ═══ */
function HowItWorks() {
  return (
    <div style={{ paddingTop: 90 }}>
      <section style={{ padding: "60px 24px 80px", background: CL.surfaceAlt, minHeight: "80vh" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <FadeIn><div style={{ fontSize: 12, color: CL.pri, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>Процесс</div></FadeIn>
          <FadeIn d={0.05}><h1 style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 700, color: CL.txt, marginBottom: 12, letterSpacing: -0.5 }}>Как мы работаем</h1></FadeIn>
          <FadeIn d={0.1}><p style={{ color: CL.txtMut, marginBottom: 48, fontSize: 16, maxWidth: 600 }}>Прозрачный процесс от первого звонка до получения груза в Астане</p></FadeIn>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {CFG.process.map((p, i) => (
              <FadeIn key={i} d={i * 0.1}>
                <div style={{ background: CL.surface, borderRadius: 12, padding: 32, border: `1px solid ${CL.border}`, display: "flex", gap: 24, alignItems: "center", transition: "all 0.3s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = CL.pri; e.currentTarget.style.transform = "translateX(8px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = CL.border; e.currentTarget.style.transform = ""; }}>
                  <div style={{ fontSize: 48, fontWeight: 800, color: CL.pri, lineHeight: 1, minWidth: 70, letterSpacing: -2 }}>{p.num}</div>
                  <div>
                    <h3 style={{ fontSize: 20, fontWeight: 600, color: CL.txt, marginBottom: 6 }}>{p.title}</h3>
                    <p style={{ fontSize: 15, color: CL.txtMut, lineHeight: 1.7 }}>{p.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn d={0.6}>
            <div style={{ marginTop: 48, textAlign: "center" }}>
              <Btn href={`https://wa.me/${CFG.whatsapp}?text=Хочу оставить заявку на доставку`}>Оставить заявку</Btn>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

/* ═══ ОТЗЫВЫ ═══ */
function Reviews() {
  return (
    <div style={{ paddingTop: 90 }}>
      <section style={{ padding: "60px 24px 80px", background: CL.surfaceAlt, minHeight: "80vh" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn><div style={{ fontSize: 12, color: CL.pri, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>Отзывы</div></FadeIn>
          <FadeIn d={0.05}><h1 style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 700, color: CL.txt, marginBottom: 12, letterSpacing: -0.5 }}>Отзывы клиентов</h1></FadeIn>
          <FadeIn d={0.1}>
            <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 48, flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 38, fontWeight: 800, color: CL.txt, letterSpacing: -1 }}>4.9</span>
                <div><Stars n={5} /><div style={{ fontSize: 12, color: CL.txtMut, marginTop: 4 }}>На основе 230+ отзывов</div></div>
              </div>
            </div>
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(330px, 1fr))", gap: 18 }}>
            {CFG.reviews.map((r, i) => (
              <FadeIn key={i} d={i * 0.06}>
                <div style={{ background: CL.surface, borderRadius: 12, padding: 26, border: `1px solid ${CL.border}`, transition: "all 0.3s" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.06)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 44, height: 44, borderRadius: 10, background: `linear-gradient(135deg, ${CL.pri}, ${CL.priDk})`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 16 }}>{r.name[0]}</div>
                      <div>
                        <div style={{ fontWeight: 600, color: CL.txt, fontSize: 14 }}>{r.name}</div>
                        <div style={{ fontSize: 11, color: CL.txtLt }}>{r.company}</div>
                      </div>
                    </div>
                    <Stars n={r.rating} />
                  </div>
                  <p style={{ fontSize: 14, color: CL.txt, lineHeight: 1.7, fontStyle: "italic", marginBottom: 12 }}>«{r.text}»</p>
                  <div style={{ fontSize: 11, color: CL.txtLt, letterSpacing: 1, textTransform: "uppercase" }}>{r.date}</div>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn d={0.4}>
            <div style={{ textAlign: "center", marginTop: 48 }}>
              <Btn href={`https://wa.me/${CFG.whatsapp}?text=Хочу оставить отзыв`}>✍️ Оставить отзыв</Btn>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

/* ═══ FAQ ═══ */
function FAQ() {
  const [openIdx, setOpenIdx] = useState(null);
  return (
    <div style={{ paddingTop: 90 }}>
      <section style={{ padding: "60px 24px 80px", background: CL.surfaceAlt, minHeight: "80vh" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <FadeIn><div style={{ fontSize: 12, color: CL.pri, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>Вопросы</div></FadeIn>
          <FadeIn d={0.05}><h1 style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 700, color: CL.txt, marginBottom: 12, letterSpacing: -0.5 }}>Частые вопросы</h1></FadeIn>
          <FadeIn d={0.1}><p style={{ color: CL.txtMut, marginBottom: 40, fontSize: 16 }}>Ответы на самые популярные вопросы наших клиентов</p></FadeIn>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {CFG.faq.map((f, i) => (
              <FadeIn key={i} d={i * 0.05}>
                <div style={{ background: CL.surface, borderRadius: 10, border: `1px solid ${openIdx === i ? CL.pri : CL.border}`, overflow: "hidden", transition: "border-color 0.3s" }}>
                  <button onClick={() => setOpenIdx(openIdx === i ? null : i)} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 24px", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}>
                    <span style={{ fontSize: 15, fontWeight: 600, color: CL.txt, paddingRight: 16 }}>{f.q}</span>
                    <span style={{ fontSize: 24, color: CL.pri, transition: "transform 0.3s", transform: openIdx === i ? "rotate(45deg)" : "", flexShrink: 0, fontWeight: 300, lineHeight: 1 }}>+</span>
                  </button>
                  <div style={{ maxHeight: openIdx === i ? 280 : 0, overflow: "hidden", transition: "max-height 0.35s ease" }}>
                    <p style={{ padding: "0 24px 22px", fontSize: 14, color: CL.txtMut, lineHeight: 1.7 }}>{f.a}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ═══ КОНТАКТЫ ═══ */
function Contacts() {
  return (
    <div style={{ paddingTop: 90 }}>
      <section style={{ padding: "60px 24px 80px", background: CL.surfaceAlt }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <FadeIn><div style={{ fontSize: 12, color: CL.pri, fontWeight: 600, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>Связь</div></FadeIn>
          <FadeIn d={0.05}><h1 style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 700, color: CL.txt, marginBottom: 12, letterSpacing: -0.5 }}>Контакты</h1></FadeIn>
          <FadeIn d={0.1}><p style={{ color: CL.txtMut, marginBottom: 48, fontSize: 16, maxWidth: 600 }}>Свяжитесь с нами удобным способом — менеджер ответит в течение 15 минут</p></FadeIn>

          {/* Контактные карточки */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, marginBottom: 32 }}>
            {[
              { icon: "📞", label: "Телефон", value: CFG.phone, href: `tel:${CFG.phone.replace(/[\s()-]/g, "")}` },
              { icon: "💬", label: "WhatsApp", value: "Написать в WhatsApp", href: `https://wa.me/${CFG.whatsapp}` },
              { icon: "✉️", label: "Email", value: CFG.email, href: `mailto:${CFG.email}` },
              { icon: "📸", label: "Instagram", value: "@cargoexpress.kz", href: CFG.instagram },
            ].map((c, i) => (
              <FadeIn key={i} d={0.15 + i * 0.06}>
                <div style={{ background: CL.surface, borderRadius: 12, padding: 22, display: "flex", alignItems: "center", gap: 14, border: `1px solid ${CL.border}`, transition: "all 0.25s", height: "100%" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = CL.pri; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.04)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = CL.border; e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>
                  <div style={{ fontSize: 22, width: 46, height: 46, display: "flex", alignItems: "center", justifyContent: "center", background: CL.priVL, borderRadius: 10, flexShrink: 0 }}>{c.icon}</div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 11, color: CL.txtLt, fontWeight: 600, marginBottom: 2, letterSpacing: 1, textTransform: "uppercase" }}>{c.label}</div>
                    {c.href ? <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" style={{ color: CL.txt, fontWeight: 600, fontSize: 14, textDecoration: "none", wordBreak: "break-word" }}>{c.value}</a> : <span style={{ color: CL.txt, fontWeight: 600, fontSize: 14 }}>{c.value}</span>}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Два склада с картами */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }} className="warehouse-grid">
            <FadeIn d={0.3}>
              <div style={{ background: CL.surface, borderRadius: 12, overflow: "hidden", border: `1px solid ${CL.border}` }}>
                <div style={{ padding: "20px 24px", borderBottom: `1px solid ${CL.border}`, background: CL.surfaceAlt }}>
                  <div style={{ fontSize: 11, color: CL.pri, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>📦 Склад отправления</div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: CL.txt, marginBottom: 4 }}>Алматы</h3>
                  <p style={{ fontSize: 13, color: CL.txtMut, margin: 0 }}>{CFG.address}</p>
                </div>
                <iframe src={CFG.mapAlmaty} style={{ width: "100%", height: 320, border: "none", display: "block" }} title="Склад Алматы" loading="lazy" />
                <div style={{ padding: "16px 24px", borderTop: `1px solid ${CL.border}`, fontSize: 13, color: CL.txtMut }}>🕐 {CFG.workHours}</div>
              </div>
            </FadeIn>
            <FadeIn d={0.4}>
              <div style={{ background: CL.surface, borderRadius: 12, overflow: "hidden", border: `1px solid ${CL.border}` }}>
                <div style={{ padding: "20px 24px", borderBottom: `1px solid ${CL.border}`, background: CL.surfaceAlt }}>
                  <div style={{ fontSize: 11, color: CL.gold, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>📍 Склад прибытия</div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: CL.txt, marginBottom: 4 }}>Астана</h3>
                  <p style={{ fontSize: 13, color: CL.txtMut, margin: 0 }}>{CFG.addressAstana}</p>
                </div>
                <iframe src={CFG.mapAstana} style={{ width: "100%", height: 320, border: "none", display: "block" }} title="Склад Астана" loading="lazy" />
                <div style={{ padding: "16px 24px", borderTop: `1px solid ${CL.border}`, fontSize: 13, color: CL.txtMut }}>🕐 {CFG.workHours}</div>
              </div>
            </FadeIn>
          </div>

          <FadeIn d={0.5}>
            <div style={{ marginTop: 32, textAlign: "center" }}>
              <Btn href={`https://wa.me/${CFG.whatsapp}`}>📋 Оставить заявку в WhatsApp</Btn>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

/* ═══ ГЛАВНЫЙ КОМПОНЕНТ ═══ */
export default function App() {
  const [pg, setPg] = useState("home");
  const pages = { home: Home, services: Services, tariffs: Tariffs, howitworks: HowItWorks, reviews: Reviews, faq: FAQ, contacts: Contacts };
  const Page = pages[pg] || Home;
  return (
    <div style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", color: CL.txt, lineHeight: 1.6, margin: 0, padding: 0, overflowX: "hidden", minHeight: "100vh", background: CL.surface }}>
      <style>{`
        *{margin:0;padding:0;box-sizing:border-box}
        @keyframes wap{0%,100%{box-shadow:0 6px 20px rgba(37,211,102,0.45)}50%{box-shadow:0 6px 28px rgba(37,211,102,0.7)}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}
        .dsk{display:flex;gap:0;align-items:center}
        .dsk-cta{display:block}
        .mob{display:none!important}
        @media(max-width:1024px){.hero-grid{grid-template-columns:1fr!important}}
        @media(max-width:900px){.dsk-cta{display:none!important}}
        @media(max-width:768px){.dsk{display:none!important}.mob{display:block!important}.warehouse-grid{grid-template-columns:1fr!important}}
        ::selection{background:${CL.pri};color:#fff}
      `}</style>
      <Nav pg={pg} go={setPg} />
      <Page go={setPg} />
      <Footer go={setPg} />
      <WA />
    </div>
  );
}