"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  Baby,
  BookOpenCheck,
  Briefcase,
  BriefcaseBusiness,
  Building2,
  Calculator,
  Car,
  CheckCircle2,
  FileText,
  GraduationCap,
  Heart,
  Home as HomeIcon,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  Store,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import ConsultationBooking from "../components/ConsultationBooking";
import LanguageToggle from "../components/LanguageToggle";
import { useLanguage } from "../lib/i18n";

function formatPhoneNumber(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 10);

  if (digits.length === 0) return "";
  if (digits.length < 4) return `(${digits}`;
  if (digits.length < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;

  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export default function Home() {
  const { t } = useLanguage();
  const [phone, setPhone] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const pricingPlans = useMemo(
    () => [
      {
        id: "free",
        badge: null,
        name: t("pricing.free.name"),
        subtitle: t("pricing.free.subtitle"),
        description: t("pricing.free.desc"),
        price: "$0.00",
        note: t("pricing.note"),
        features: [
          { icon: Briefcase, text: t("pricing.free.f1") },
          { icon: GraduationCap, text: t("pricing.free.f2") },
          { icon: Baby, text: t("pricing.free.f3") },
        ],
      },
      {
        id: "deluxe",
        badge: t("pricing.popular"),
        name: t("pricing.deluxe.name"),
        subtitle: t("pricing.deluxe.subtitle"),
        description: t("pricing.deluxe.desc"),
        price: "$59.99",
        note: t("pricing.note"),
        includes: t("pricing.deluxe.includes"),
        features: [
          { icon: HomeIcon, text: t("pricing.deluxe.f1") },
          { icon: Users, text: t("pricing.deluxe.f2") },
          { icon: Heart, text: t("pricing.deluxe.f3") },
        ],
      },
      {
        id: "premier",
        badge: null,
        name: t("pricing.premier.name"),
        subtitle: t("pricing.premier.subtitle"),
        description: t("pricing.premier.desc"),
        price: "$99.99",
        note: t("pricing.note"),
        includes: t("pricing.premier.includes"),
        features: [
          { icon: TrendingUp, text: t("pricing.premier.f1") },
          { icon: Building2, text: t("pricing.premier.f2") },
          { icon: Store, text: t("pricing.premier.f3") },
        ],
      },
      {
        id: "self-employed",
        badge: null,
        name: t("pricing.self.name"),
        subtitle: t("pricing.self.subtitle"),
        description: t("pricing.self.desc"),
        price: "$109.99",
        note: t("pricing.note"),
        includes: t("pricing.self.includes"),
        features: [
          { icon: Car, text: t("pricing.self.f1") },
          { icon: Store, text: t("pricing.self.f2") },
          { icon: Users, text: t("pricing.self.f3") },
        ],
      },
    ],
    [t]
  );

  const services = useMemo(
    () => [
      {
        id: "tax",
        icon: Calculator,
        title: t("services.tax.title"),
        text: t("services.tax.text"),
      },
      {
        id: "training",
        icon: BookOpenCheck,
        title: t("services.training.title"),
        text: t("services.training.text"),
      },
      {
        id: "business",
        icon: BriefcaseBusiness,
        title: t("services.business.title"),
        text: t("services.business.text"),
      },
      {
        id: "docs",
        icon: FileText,
        title: t("services.docs.title"),
        text: t("services.docs.text"),
      },
      {
        id: "invest",
        icon: Building2,
        title: t("services.invest.title"),
        text: t("services.invest.text"),
      },
      {
        id: "consult",
        icon: Users,
        title: t("services.consult.title"),
        text: t("services.consult.text"),
      },
    ],
    [t]
  );

  const processSteps = useMemo(
    () => [
      {
        number: "01",
        title: t("process.1.title"),
        text: t("process.1.text"),
      },
      {
        number: "02",
        title: t("process.2.title"),
        text: t("process.2.text"),
      },
      {
        number: "03",
        title: t("process.3.title"),
        text: t("process.3.text"),
      },
      {
        number: "04",
        title: t("process.4.title"),
        text: t("process.4.text"),
      },
    ],
    [t]
  );

  const trainingItems = useMemo(
    () => [
      t("training.i1"),
      t("training.i2"),
      t("training.i3"),
      t("training.i4"),
      t("training.i5"),
    ],
    [t]
  );

  const closeMenu = () => setMenuOpen(false);
  const openBooking = () => {
    closeMenu();
    setBookingOpen(true);
  };

  const submitLead = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const name = data.get("name");
    const email = data.get("email");
    const service = data.get("service");
    const message = data.get("message");

    const whatsappMessage = `
${t("booking.wa.intro")}

${t("booking.wa.service")}: ${service}

${t("booking.summary.name")}: ${name}
${t("booking.summary.phone")}: ${phone}
${t("booking.summary.email")}: ${email || t("booking.notProvided")}

${t("contact.message")}:
${message || t("booking.wa.goalDefault")}
    `.trim();

    const whatsappUrl = `https://wa.me/13478737818?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <main>
      <header className={`header${menuOpen ? " menu-open" : ""}`}>
        <div className="container nav">
          <a
            className="brand"
            href="#top"
            aria-label="Paulino Multiservices"
            onClick={closeMenu}
          >
            <span>
              <strong>PAULINO MULTISERVICES</strong>
              <small>{t("brand.tag")}</small>
            </span>
          </a>

          <nav className="navlinks" aria-label={t("nav.primary")}>
            <div
              className={`nav-dropdown${servicesOpen ? " is-open" : ""}`}
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                className="nav-dropdown-trigger"
                aria-expanded={servicesOpen}
                aria-haspopup="menu"
                onClick={() => setServicesOpen((open) => !open)}
              >
                {t("nav.services")}
              </button>
              <div className="nav-dropdown-menu" role="menu">
                <a
                  href="#services"
                  role="menuitem"
                  onClick={() => setServicesOpen(false)}
                >
                  {t("nav.services")}
                </a>
                <a
                  href="#training"
                  role="menuitem"
                  onClick={() => setServicesOpen(false)}
                >
                  {t("nav.training")}
                </a>
              </div>
            </div>
            <a href="#pricing">{t("nav.pricing")}</a>
            <a href="/w4-calculator">{t("nav.w4")}</a>
            <a href="#about">{t("nav.about")}</a>
          </nav>

          <div className="actions">
            <LanguageToggle />

            <a className="btn btn-outline" href="tel:+13478737818">
              {t("nav.call")}
            </a>

            <a className="btn btn-primary" href="#contact" onClick={(event) => {
              event.preventDefault();
              openBooking();
            }}>
              {t("nav.start")}
              <ArrowRight size={17} />
            </a>

            <button
              className="menu-btn"
              type="button"
              aria-label={menuOpen ? t("nav.close") : t("nav.open")}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        <nav
          id="mobile-nav"
          className={`mobile-nav${menuOpen ? " is-open" : ""}`}
          aria-label={t("nav.mobile")}
        >
          <a href="#services" onClick={closeMenu}>
            {t("nav.services")}
          </a>
          <a className="mobile-sublink" href="#training" onClick={closeMenu}>
            {t("nav.training")}
          </a>
          <a href="#pricing" onClick={closeMenu}>
            {t("nav.pricing")}
          </a>
          <a href="/w4-calculator" onClick={closeMenu}>
            {t("nav.w4")}
          </a>
          <a href="#about" onClick={closeMenu}>
            {t("nav.about")}
          </a>
          <a href="tel:+13478737818" onClick={closeMenu}>
            {t("nav.call")}
          </a>
          <a
            className="btn btn-primary"
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              openBooking();
            }}
          >
            {t("nav.start")}
            <ArrowRight size={17} />
          </a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="container hero-grid">
          <div className="hero-content">
            <h1>
              {t("hero.title1")}
              <br />
              <span className="gold">{t("hero.title2")}</span>
            </h1>

            <p>{t("hero.copy")}</p>

            <div className="hero-actions">
              <button
                className="btn btn-primary"
                type="button"
                onClick={openBooking}
              >
                {t("hero.book")}
                <ArrowRight size={17} />
              </button>

              <a className="btn btn-outline" href="/w4-calculator">
                {t("hero.w4")}
              </a>
            </div>

            <div className="trust-row">
              <span>
                <BadgeCheck size={17} />
                <b>{t("hero.trust1a")}</b> {t("hero.trust1b")}
              </span>

              <span>
                <ShieldCheck size={17} />
                <b>{t("hero.trust2a")}</b> {t("hero.trust2b")}
              </span>

              <span>
                <MessageCircle size={17} />
                <b>{t("hero.trust3a")}</b> {t("hero.trust3b")}
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-card">
              <Image
                src="/hero-logo.jpg"
                alt={t("hero.logoAlt")}
                width={1024}
                height={1024}
                sizes="(max-width: 960px) 90vw, 560px"
                priority
              />
            </div>

            <div className="floating floating-one">
              <strong>{t("hero.float1.title")}</strong>
              <span>{t("hero.float1.text")}</span>
            </div>

            <div className="floating floating-two">
              <strong>{t("hero.float2.title")}</strong>
              <span>{t("hero.float2.text")}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container stats-grid">
          <div className="stat">
            <strong>01</strong>
            <span>{t("stats.1")}</span>
          </div>

          <div className="stat">
            <strong>06+</strong>
            <span>{t("stats.2")}</span>
          </div>

          <div className="stat">
            <strong>EN / ES</strong>
            <span>{t("stats.3")}</span>
          </div>

          <div className="stat">
            <strong>365</strong>
            <span>{t("stats.4")}</span>
          </div>
        </div>
      </section>

      <section className="section pricing" id="pricing">
        <div className="container">
          <div className="eyebrow">{t("pricing.eyebrow")}</div>

          <h2 className="section-title">{t("pricing.title")}</h2>

          <p className="section-copy">{t("pricing.copy")}</p>

          <button
            className="btn btn-outline pricing-quiz-btn"
            type="button"
            onClick={openBooking}
          >
            {t("pricing.quiz")}
            <ArrowRight size={17} />
          </button>

          <div className="pricing-grid">
            {pricingPlans.map((plan) => (
              <article
                className={`pricing-card${plan.badge ? " is-popular" : ""}`}
                key={plan.id}
              >
                {plan.badge && <div className="pricing-badge">{plan.badge}</div>}

                <div className="pricing-tier">{plan.name}</div>
                <h3>{plan.subtitle}</h3>
                <p>{plan.description}</p>

                {plan.includes && (
                  <div className="pricing-includes">{plan.includes}</div>
                )}

                <ul className="pricing-features">
                  {plan.features.map(({ icon: Icon, text }, index) => (
                    <li key={`${plan.id}-f${index}`}>
                      <Icon size={18} />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>

                <div className="pricing-price">
                  <strong>{plan.price}</strong>
                  <span>{plan.note}</span>
                </div>

                <button
                  className={`btn ${plan.badge ? "btn-primary" : "btn-outline"}`}
                  type="button"
                  onClick={openBooking}
                >
                  {t("pricing.start")}
                  <ArrowRight size={17} />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <div className="eyebrow">{t("services.eyebrow")}</div>

          <h2 className="section-title">{t("services.title")}</h2>

          <p className="section-copy">{t("services.copy")}</p>

          <div className="cards">
            {services.map(({ id, icon: Icon, title, text }) => (
              <article className="card" key={id}>
                <div className="iconbox">
                  <Icon />
                </div>

                <h3>{title}</h3>
                <p>{text}</p>

                <a href="#contact">{t("services.request")}</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section process" id="process">
        <div className="container">
          <div className="eyebrow">{t("process.eyebrow")}</div>

          <h2 className="section-title">{t("process.title")}</h2>

          <div className="process-grid">
            {processSteps.map((step) => (
              <div className="step" key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="training">
        <div className="container split">
          <div className="flyer">
            <Image
              src="/tax-training-flyer.png"
              alt={t("training.flyerAlt")}
              width={828}
              height={1107}
              sizes="(max-width: 960px) 90vw, 520px"
            />
          </div>

          <div>
            <div className="eyebrow">{t("training.eyebrow")}</div>

            <h2 className="section-title">{t("training.title")}</h2>

            <p className="section-copy">{t("training.copy")}</p>

            <div className="list">
              {trainingItems.map((item, index) => (
                <div key={index}>
                  <CheckCircle2 size={19} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <a className="btn btn-primary" href="#contact">
              {t("training.cta")}
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      <section className="section process" id="about">
        <div className="container split">
          <div>
            <div className="eyebrow">{t("about.eyebrow")}</div>

            <h2 className="section-title">{t("about.title")}</h2>
          </div>

          <div>
            <p className="section-copy">{t("about.copy")}</p>

            <div className="list">
              <div>
                <CheckCircle2 size={19} />
                <span>{t("about.i1")}</span>
              </div>

              <div>
                <CheckCircle2 size={19} />
                <span>{t("about.i2")}</span>
              </div>

              <div>
                <CheckCircle2 size={19} />
                <span>{t("about.i3")}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="experience">
        <div className="container">
          <div className="eyebrow">{t("experience.eyebrow")}</div>

          <h2 className="section-title">{t("experience.title")}</h2>

          <div className="testimonials">
            <blockquote className="quote">
              <p>{t("experience.q1")}</p>
              <footer>{t("experience.a1")}</footer>
            </blockquote>

            <blockquote className="quote">
              <p>{t("experience.q2")}</p>
              <footer>{t("experience.a2")}</footer>
            </blockquote>

            <blockquote className="quote">
              <p>{t("experience.q3")}</p>
              <footer>{t("experience.a3")}</footer>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="section process" id="faq">
        <div className="container faq">
          <div>
            <div className="eyebrow">{t("faq.eyebrow")}</div>

            <h2 className="section-title">{t("faq.title")}</h2>

            <p className="section-copy">{t("faq.copy")}</p>
          </div>

          <div>
            <details>
              <summary>{t("faq.q1")}</summary>
              <p>{t("faq.a1")}</p>
            </details>

            <details>
              <summary>{t("faq.q2")}</summary>
              <p>{t("faq.a2")}</p>
            </details>

            <details>
              <summary>{t("faq.q3")}</summary>
              <p>{t("faq.a3")}</p>
            </details>

            <details>
              <summary>{t("faq.q4")}</summary>
              <p>{t("faq.a4")}</p>
            </details>
          </div>
        </div>
      </section>

      <section className="section contact" id="contact">
        <div className="container contact-grid">
          <div>
            <div className="eyebrow">{t("contact.eyebrow")}</div>

            <h2 className="section-title">{t("contact.title")}</h2>

            <p className="section-copy">{t("contact.copy")}</p>

            <div className="contact-items">
              <a className="contact-item" href="tel:+13478737818">
                <Phone size={19} />
                347-873-7818
              </a>

              <a
                className="contact-item"
                href="mailto:paulinomultiservices@gmail.com"
              >
                <Mail size={19} />
                paulinomultiservices@gmail.com
              </a>

              <div className="contact-item">
                <MapPin size={19} />
                {t("contact.location")}
              </div>
            </div>
          </div>

          <form className="form" onSubmit={submitLead}>
            <input name="name" required placeholder={t("contact.name")} />

            <input
              name="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              required
              placeholder="(555) 123-4567"
              value={phone}
              onChange={(event) => setPhone(formatPhoneNumber(event.target.value))}
              maxLength={14}
              pattern="\(\d{3}\) \d{3}-\d{4}"
              title={t("contact.phoneTitle")}
            />

            <input
              name="email"
              type="email"
              placeholder={t("contact.email")}
            />

            <select name="service" required defaultValue="">
              <option value="" disabled>
                {t("contact.service")}
              </option>

              {services.map((service) => (
                <option key={service.id} value={service.title}>
                  {service.title}
                </option>
              ))}
            </select>

            <textarea
              className="full"
              name="message"
              placeholder={t("contact.message")}
            />

            <button className="btn btn-primary full" type="submit">
              {t("contact.submit")}
              <ArrowRight size={17} />
            </button>
          </form>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            © {new Date().getFullYear()} Paulino Multiservices LLC.{" "}
            {t("footer.rights")}
          </div>

          <div className="footer-links">
            <a href="#services">{t("nav.services")}</a>
            <a href="#faq">{t("nav.faq")}</a>
            <a href="#contact">{t("contact.eyebrow")}</a>
            <a
              className="footer-social"
              href="https://www.instagram.com/paulinotaxservices_/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t("footer.instagram")}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="2"
                  y="2"
                  width="20"
                  height="20"
                  rx="5"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="4"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
      <ConsultationBooking
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
    </main>
  );
}
