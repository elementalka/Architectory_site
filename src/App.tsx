import { useEffect, useMemo, useState } from "react";
import type { CSSProperties, FormEvent, PointerEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  DollarSign,
  Globe2,
  Handshake,
  Landmark,
  Layers,
  LineChart,
  Mail,
  MapPin,
  Menu,
  PhoneCall,
  PieChart,
  Scale,
  Send,
  ShieldCheck,
  Target,
  TrendingUp,
  X
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type ModalState =
  | { type: "contact" }
  | { type: "insight"; insight: Insight }
  | null;

type Insight = {
  title: string;
  text: string;
  tag: string;
  value: string;
  detail: string;
};

type InsightKey = "macro" | "markets" | "cases";

const navItems = [
  { label: "О компании", href: "#about" },
  { label: "Инвестиции", href: "#strategies" },
  { label: "Стратегии", href: "#portfolio" },
  { label: "Кейсы", href: "#cases" },
  { label: "Аналитика", href: "#analytics" },
  { label: "Контакты", href: "#contacts" }
];

const heroSlides = [
  {
    eyebrow: "01 / Долгосрочный капитал",
    title: "Инвестиции\nв будущее",
    text:
      "Мы создаем долгосрочную ценность для частных клиентов через продуманные стратегии и глубокую аналитику.",
    note:
      "Northbridge Investments - частная инвестиционная компания с глобальным подходом и локальной экспертизой.",
    metric: "$3.2B+",
    metricLabel: "активов под управлением"
  },
  {
    eyebrow: "02 / Глобальная экспертиза",
    title: "Капитал,\nкоторый работает",
    text:
      "Команда соединяет макроэкономику, частные сделки и ликвидные рынки в единую архитектуру портфеля.",
    note:
      "Мы сопровождаем решения от инвестиционного тезиса до мониторинга результата и контроля риска.",
    metric: "15+",
    metricLabel: "лет на рынке"
  },
  {
    eyebrow: "03 / Сдержанный рост",
    title: "Точная\nстратегия риска",
    text:
      "Каждый портфель собирается вокруг целей клиента, горизонта планирования и прозрачной системы отчетности.",
    note:
      "Управление строится на сценарном анализе, диверсификации и дисциплине принятия решений.",
    metric: "98%",
    metricLabel: "удовлетворенность клиентов"
  }
];

const stats: Array<{
  value: string;
  label: string;
  icon: LucideIcon;
}> = [
  { value: "$3.2B+", label: "Активы под управлением", icon: DollarSign },
  { value: "15+", label: "Лет на рынке", icon: TrendingUp },
  { value: "7", label: "Стран присутствия", icon: Globe2 },
  { value: "98%", label: "Удовлетворенность клиентов", icon: CheckCircle2 }
];

const strategies: Array<{
  title: string;
  subtitle: string;
  image: string;
  icon: LucideIcon;
  allocation: string;
  risk: string;
  text: string;
  points: string[];
  color: string;
}> = [
  {
    title: "Частный капитал",
    subtitle: "Инвестиции в перспективные растущие компании.",
    image: "strategy-private",
    icon: BriefcaseBusiness,
    allocation: "34%",
    risk: "Средний",
    text:
      "Фокус на компаниях с понятной экономикой, сильной командой и пространством для масштабирования.",
    points: ["Growth equity", "M&A сопровождение", "Операционная экспертиза"],
    color: "#b78a45"
  },
  {
    title: "Недвижимость",
    subtitle: "Доходные активы на стабильных рынках.",
    image: "strategy-realestate",
    icon: Building2,
    allocation: "28%",
    risk: "Умеренный",
    text:
      "Коммерческие и mixed-use объекты в локациях с устойчивым спросом и прогнозируемым cash flow.",
    points: ["Core+", "Value-add", "Долгосрочная аренда"],
    color: "#3a8f8d"
  },
  {
    title: "Публичные рынки",
    subtitle: "Гибкие стратегии на глобальных фондовых рынках.",
    image: "strategy-markets",
    icon: LineChart,
    allocation: "38%",
    risk: "Контролируемый",
    text:
      "Ликвидная часть портфеля, которая поддерживает баланс, хеджирование и доступ к глобальному росту.",
    points: ["ETF и облигации", "Factor investing", "Тактическая ребалансировка"],
    color: "#496aa8"
  }
];

const benefits: Array<{
  title: string;
  text: string;
  icon: LucideIcon;
}> = [
  {
    title: "Опыт и экспертиза",
    text: "Команда профессионалов с многолетним опытом в инвестиционной сфере.",
    icon: Landmark
  },
  {
    title: "Индивидуальный подход",
    text: "Каждое решение адаптируется под уникальные цели и потребности клиента.",
    icon: Target
  },
  {
    title: "Прозрачность",
    text: "Мы обеспечиваем честность и открытость на всех этапах сотрудничества.",
    icon: ShieldCheck
  },
  {
    title: "Долгосрочные результаты",
    text: "Фокус на устойчивый рост и создание ценности в долгосрочной перспективе.",
    icon: BarChart3
  }
];

const insightTabs: Array<{ key: InsightKey; label: string }> = [
  { key: "macro", label: "Макро" },
  { key: "markets", label: "Рынки" },
  { key: "cases", label: "Кейсы" }
];

const insights: Record<InsightKey, Insight[]> = {
  macro: [
    {
      tag: "Обзор",
      value: "Q3",
      title: "Ставки остаются главным драйвером переоценки активов",
      text: "Сценарный анализ показывает, что качественные денежные потоки снова получают премию.",
      detail:
        "Команда Northbridge оценивает не только базовый сценарий, но и чувствительность портфеля к инфляции, ставкам и валютам. Это помогает удерживать баланс между доходностью и ликвидностью."
    },
    {
      tag: "Риск",
      value: "4.8%",
      title: "Защитная часть портфелей усиливается короткой дюрацией",
      text: "Консервативный слой остается гибким и быстро реагирует на изменение денежного рынка.",
      detail:
        "Короткая дюрация снижает волатильность, а качественные эмитенты поддерживают прогнозируемый купонный поток без чрезмерной концентрации."
    },
    {
      tag: "Тренд",
      value: "AI",
      title: "Инфраструктура данных становится отдельным классом возможностей",
      text: "Спрос на вычисления, энергетику и дата-центры меняет карту частных сделок.",
      detail:
        "Мы смотрим на цепочку стоимости целиком: землю, энергетику, девелопмент, оборудование и операционные модели, которые создают устойчивую маржу."
    }
  ],
  markets: [
    {
      tag: "Public",
      value: "+12%",
      title: "Глобальные акции требуют более точной селекции",
      text: "Рост индексов все сильнее концентрируется в компаниях с реальным free cash flow.",
      detail:
        "Публичная часть портфеля строится через сочетание широких факторов, качественных эмитентов и тактических защитных позиций."
    },
    {
      tag: "Credit",
      value: "A-",
      title: "Кредитные стратегии снова конкурируют с equity-risk",
      text: "Качественный корпоративный долг возвращает портфелю предсказуемость.",
      detail:
        "Мы сравниваем спреды с историческими диапазонами и держим фокус на эмитентах, где долговая нагрузка остается управляемой."
    },
    {
      tag: "FX",
      value: "7",
      title: "Валютная диверсификация становится частью базовой архитектуры",
      text: "Мультивалютные потоки помогают снижать зависимость от одного экономического цикла.",
      detail:
        "Валютное распределение привязано к будущим расходам клиента, географии активов и горизонту планирования."
    }
  ],
  cases: [
    {
      tag: "Real estate",
      value: "18 мес.",
      title: "Репозиционирование офисного актива в премиальный mixed-use",
      text: "Проект увеличил заполняемость и стабилизировал арендный поток.",
      detail:
        "Команда пересобрала tenant mix, усилила энергоэффективность объекта и зафиксировала долгосрочные договоры с якорными арендаторами."
    },
    {
      tag: "Private",
      value: "2.4x",
      title: "Рост B2B-платформы через операционную дисциплину",
      text: "Инвестиции сопровождались внедрением финансовой отчетности и новой модели продаж.",
      detail:
        "Помимо капитала, компания получила систему метрик, поддержку M&A и план выхода на соседние рынки."
    },
    {
      tag: "Portfolio",
      value: "-31%",
      title: "Снижение просадки семейного капитала в стресс-сценарии",
      text: "Ребалансировка повысила ликвидность без отказа от долгосрочных идей.",
      detail:
        "Портфель был разделен на резерв, доходный слой и ростовой слой, чтобы каждое решение имело понятную функцию."
    }
  ]
};

const profiles = [
  {
    name: "Preserve",
    label: "Защита капитала",
    split: [18, 22, 38, 22],
    note: "Больше ликвидности, облигаций и недвижимости с прогнозируемым доходом."
  },
  {
    name: "Balance",
    label: "Сбалансированный рост",
    split: [28, 25, 28, 19],
    note: "Равновесие между частными сделками, недвижимостью и публичными рынками."
  },
  {
    name: "Compound",
    label: "Долгий горизонт",
    split: [42, 18, 26, 14],
    note: "Акцент на ростовые активы при сохранении защитного слоя."
  }
];

const splitLabels = ["Private", "Real estate", "Public", "Liquidity"];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHero, setActiveHero] = useState(0);
  const [activeStrategy, setActiveStrategy] = useState(0);
  const [activeInsightTab, setActiveInsightTab] = useState<InsightKey>("macro");
  const [activeProfile, setActiveProfile] = useState(1);
  const [modal, setModal] = useState<ModalState>(null);
  const [formSent, setFormSent] = useState(false);

  const hero = heroSlides[activeHero];
  const selectedStrategy = strategies[activeStrategy];
  const currentProfile = profiles[activeProfile];
  const currentInsights = insights[activeInsightTab];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveHero((current) => (current + 1) % heroSlides.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-locked", menuOpen || Boolean(modal));

    return () => document.body.classList.remove("menu-locked");
  }, [menuOpen, modal]);

  const strategyTotal = useMemo(
    () => strategies.reduce((sum, item) => sum + Number.parseInt(item.allocation, 10), 0),
    []
  );

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  const handleHeroMove = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    event.currentTarget.style.setProperty("--cursor-x", `${x}%`);
    event.currentTarget.style.setProperty("--cursor-y", `${y}%`);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormSent(true);
    window.setTimeout(() => setFormSent(false), 3600);
  };

  return (
    <main>
      <header className={`site-header ${menuOpen ? "is-open" : ""}`}>
        <button className="brand" type="button" onClick={() => scrollTo("#top")} aria-label="Northbridge Investments">
          <span>NORTHBRIDGE</span>
          <small>INVESTMENTS</small>
        </button>

        <nav className="desktop-nav" aria-label="Основная навигация">
          {navItems.map((item) => (
            <a
              href={item.href}
              key={item.href}
              onClick={(event) => {
                event.preventDefault();
                scrollTo(item.href);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button className="nav-cta" type="button" onClick={() => setModal({ type: "contact" })}>
          Связаться с нами
        </button>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className="mobile-nav" aria-label="Мобильная навигация">
          {navItems.map((item) => (
            <a
              href={item.href}
              key={item.href}
              onClick={(event) => {
                event.preventDefault();
                scrollTo(item.href);
              }}
            >
              {item.label}
              <ChevronRight size={16} />
            </a>
          ))}
          <button type="button" onClick={() => setModal({ type: "contact" })}>
            Связаться с нами
            <ArrowRight size={16} />
          </button>
        </nav>
      </header>

      <section className="hero" id="top" onPointerMove={handleHeroMove}>
        <picture className="hero-media" aria-hidden="true">
          <source
            srcSet="/assets/hero-skyline-960.webp 960w, /assets/hero-skyline-1440.webp 1440w, /assets/hero-skyline-1920.webp 1920w"
            sizes="100vw"
            type="image/webp"
          />
          <img src="/assets/hero-skyline.png" alt="" />
        </picture>
        <div className="hero-wash" aria-hidden="true" />
        <div className="hero-cursor" aria-hidden="true" />

        <div className="shell hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">{hero.eyebrow}</span>
            <h1>
              {hero.title.split("\n").map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <p>{hero.text}</p>
            <div className="hero-actions">
              <button type="button" className="button primary" onClick={() => scrollTo("#strategies")}>
                Наши стратегии
                <ArrowRight size={16} />
              </button>
              <button type="button" className="button ghost" onClick={() => scrollTo("#analytics")}>
                Узнать больше
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <aside className="hero-note">
            <span />
            <p>{hero.note}</p>
            <strong>{hero.metric}</strong>
            <small>{hero.metricLabel}</small>
          </aside>

          <div className="hero-pager" aria-label="Слайды первого экрана">
            {heroSlides.map((slide, index) => (
              <button
                type="button"
                key={slide.eyebrow}
                aria-label={`Показать слайд ${index + 1}`}
                aria-pressed={activeHero === index}
                className={activeHero === index ? "active" : ""}
                onClick={() => setActiveHero(index)}
              >
                {String(index + 1).padStart(2, "0")}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="stats-band" id="about" aria-label="Ключевые показатели Northbridge">
        <div className="shell stats-grid">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <article className="stat-card" key={stat.label}>
                <Icon size={22} strokeWidth={1.6} />
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section strategies-section" id="strategies">
        <div className="shell strategies-layout">
          <div className="section-intro">
            <span className="eyebrow">Инвестиционные направления</span>
            <h2>Инвестиционные стратегии</h2>
            <p>
              Мы предлагаем широкий спектр инвестиционных решений, адаптированных под цели,
              горизонт и риск-профиль каждого клиента.
            </p>
            <button type="button" className="button dark" onClick={() => scrollTo("#portfolio")}>
              Смотреть все стратегии
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="strategy-cards" aria-label="Список стратегий">
            {strategies.map((strategy, index) => {
              const Icon = strategy.icon;
              return (
                <button
                  type="button"
                  key={strategy.title}
                  className={`strategy-card ${activeStrategy === index ? "is-active" : ""}`}
                  style={{ "--accent": strategy.color } as CSSProperties}
                  onClick={() => setActiveStrategy(index)}
                  aria-pressed={activeStrategy === index}
                >
                  <picture>
                    <source
                      srcSet={`/assets/${strategy.image}-640.webp 640w, /assets/${strategy.image}-960.webp 960w`}
                      sizes="(max-width: 760px) 88vw, 25vw"
                      type="image/webp"
                    />
                    <img src={`/assets/${strategy.image}.png`} alt={strategy.title} loading="lazy" decoding="async" />
                  </picture>
                  <span className="card-icon">
                    <Icon size={18} />
                  </span>
                  <strong>{strategy.title}</strong>
                  <small>{strategy.subtitle}</small>
                </button>
              );
            })}
          </div>
        </div>

        <div className="shell strategy-detail">
          <div className="detail-copy">
            <span className="eyebrow">Активная стратегия</span>
            <h3>{selectedStrategy.title}</h3>
            <p>{selectedStrategy.text}</p>
          </div>
          <div className="detail-metrics">
            <div>
              <span>Доля портфеля</span>
              <strong>{selectedStrategy.allocation}</strong>
            </div>
            <div>
              <span>Риск-профиль</span>
              <strong>{selectedStrategy.risk}</strong>
            </div>
            <div>
              <span>Суммарная модель</span>
              <strong>{strategyTotal}%</strong>
            </div>
          </div>
          <ul className="detail-points">
            {selectedStrategy.points.map((point) => (
              <li key={point}>
                <CheckCircle2 size={16} />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="benefits-band">
        <div className="shell benefits-grid">
          <div className="benefit-title">
            <span className="eyebrow">Northbridge advantage</span>
            <h2>Почему выбирают Northbridge</h2>
          </div>
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <article className="benefit-item" key={benefit.title}>
                <Icon size={22} />
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section portfolio-section" id="portfolio">
        <div className="shell portfolio-layout">
          <div className="section-intro compact">
            <span className="eyebrow">Portfolio lab</span>
            <h2>Архитектура капитала под горизонт клиента</h2>
            <p>
              Портфель собирается как система: защитный слой, ликвидная часть, ростовые активы
              и частные возможности работают вместе.
            </p>
          </div>

          <div className="profile-tool">
            <div className="profile-tabs" role="tablist" aria-label="Профили портфеля">
              {profiles.map((profile, index) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeProfile === index}
                  key={profile.name}
                  className={activeProfile === index ? "active" : ""}
                  onClick={() => setActiveProfile(index)}
                >
                  <strong>{profile.name}</strong>
                  <span>{profile.label}</span>
                </button>
              ))}
            </div>

            <div className="allocation-bars" aria-live="polite">
              {currentProfile.split.map((value, index) => (
                <div className="allocation-row" key={splitLabels[index]}>
                  <span>{splitLabels[index]}</span>
                  <div className="bar-track">
                    <i style={{ width: `${value}%` }} />
                  </div>
                  <strong>{value}%</strong>
                </div>
              ))}
            </div>
            <p>{currentProfile.note}</p>
          </div>
        </div>
      </section>

      <section className="section analytics-section" id="analytics">
        <div className="shell analytics-head">
          <div>
            <span className="eyebrow">Research desk</span>
            <h2>Актуальная аналитика</h2>
          </div>
          <div className="insight-tabs" role="tablist" aria-label="Категории аналитики">
            {insightTabs.map((tab) => (
              <button
                type="button"
                role="tab"
                aria-selected={activeInsightTab === tab.key}
                className={activeInsightTab === tab.key ? "active" : ""}
                key={tab.key}
                onClick={() => setActiveInsightTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="shell insight-grid">
          {currentInsights.map((insight) => (
            <button
              type="button"
              className="insight-card"
              key={insight.title}
              onClick={() => setModal({ type: "insight", insight })}
            >
              <span>{insight.tag}</span>
              <strong>{insight.value}</strong>
              <h3>{insight.title}</h3>
              <p>{insight.text}</p>
              <i>
                Читать
                <ArrowUpRight size={15} />
              </i>
            </button>
          ))}
        </div>
      </section>

      <section className="section cases-section" id="cases">
        <div className="shell cases-layout">
          <div className="case-lead">
            <span className="eyebrow">Selected outcomes</span>
            <h2>Кейсы, где стратегия стала результатом</h2>
            <p>
              Мы работаем незаметно, но измеримо: контроль риска, дисциплина капитала и ясная
              логика каждого действия.
            </p>
          </div>
          <div className="case-strip">
            <article>
              <Layers size={20} />
              <strong>Mixed-use asset</strong>
              <span>Стабилизация денежного потока за 18 месяцев</span>
            </article>
            <article>
              <Handshake size={20} />
              <strong>B2B platform</strong>
              <span>Рост выручки после внедрения операционной модели</span>
            </article>
            <article>
              <Scale size={20} />
              <strong>Family portfolio</strong>
              <span>Снижение просадки через сценарную ребалансировку</span>
            </article>
          </div>
        </div>
      </section>

      <section className="section contact-section" id="contacts">
        <div className="shell contact-layout">
          <div>
            <span className="eyebrow">Private consultation</span>
            <h2>Обсудим инвестиционную архитектуру вашего капитала</h2>
            <p>
              Оставьте контакт, и команда Northbridge подготовит первичный взгляд на цели,
              горизонт и возможную структуру портфеля.
            </p>
            <div className="contact-links">
              <a href="tel:+442080000000">
                <PhoneCall size={16} />
                +44 20 8000 0000
              </a>
              <a href="mailto:office@northbridge.investments">
                <Mail size={16} />
                office@northbridge.investments
              </a>
              <a href="https://maps.google.com/?q=London%20City" target="_blank" rel="noreferrer">
                <MapPin size={16} />
                London / Zurich / Dubai
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              <span>Имя</span>
              <input name="name" type="text" placeholder="Ваше имя" required />
            </label>
            <label>
              <span>Email</span>
              <input name="email" type="email" placeholder="name@company.com" required />
            </label>
            <label>
              <span>Интерес</span>
              <select name="interest" defaultValue="portfolio">
                <option value="portfolio">Архитектура портфеля</option>
                <option value="private">Частный капитал</option>
                <option value="realestate">Недвижимость</option>
                <option value="markets">Публичные рынки</option>
              </select>
            </label>
            <label>
              <span>Сообщение</span>
              <textarea name="message" placeholder="Кратко о целях и горизонте" rows={4} />
            </label>
            <button type="submit" className="button primary">
              {formSent ? "Заявка отправлена" : "Запросить консультацию"}
              {formSent ? <CheckCircle2 size={16} /> : <Send size={16} />}
            </button>
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <div className="shell footer-layout">
          <button className="brand footer-brand" type="button" onClick={() => scrollTo("#top")}>
            <span>NORTHBRIDGE</span>
            <small>INVESTMENTS</small>
          </button>
          <p>Private investment company. Global view, disciplined execution.</p>
          <button type="button" onClick={() => setModal({ type: "contact" })}>
            Назначить встречу
            <CalendarDays size={15} />
          </button>
        </div>
      </footer>

      {modal && (
        <div className="modal-backdrop" role="presentation" onClick={() => setModal(null)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label={modal.type === "contact" ? "Контактная форма" : modal.insight.title}
            onClick={(event) => event.stopPropagation()}
          >
            <button className="modal-close" type="button" onClick={() => setModal(null)} aria-label="Закрыть">
              <X size={18} />
            </button>

            {modal.type === "contact" ? (
              <>
                <span className="eyebrow">Northbridge desk</span>
                <h2>Персональная консультация</h2>
                <p>
                  Команда свяжется с вами, чтобы уточнить цели, горизонт и предпочтительный формат
                  инвестиционного сопровождения.
                </p>
                <div className="modal-actions">
                  <a href="mailto:office@northbridge.investments">
                    Написать на email
                    <Mail size={16} />
                  </a>
                  <a href="tel:+442080000000">
                    Позвонить
                    <PhoneCall size={16} />
                  </a>
                </div>
              </>
            ) : (
              <>
                <span className="eyebrow">{modal.insight.tag}</span>
                <h2>{modal.insight.title}</h2>
                <p>{modal.insight.detail}</p>
                <button type="button" className="button primary" onClick={() => setModal({ type: "contact" })}>
                  Обсудить выводы
                  <ArrowRight size={16} />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

export default App;
