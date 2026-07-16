"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type Locale = "en" | "es";

type Dictionary = Record<string, string>;

const en: Dictionary = {
  "brand.tag": "LLC · PROFESSIONAL SERVICES",
  "nav.services": "Services",
  "nav.pricing": "Pricing",
  "nav.w4": "W4 Calculator",
  "nav.training": "Training",
  "nav.about": "About",
  "nav.faq": "FAQ",
  "nav.call": "Call Now",
  "nav.start": "Get Started",
  "nav.open": "Open navigation menu",
  "nav.close": "Close navigation menu",
  "nav.mobile": "Mobile navigation",
  "nav.primary": "Primary navigation",

  "hero.title1": "More than taxes.",
  "hero.title2": "A partner for progress.",
  "hero.copy":
    "Paulino Multiservices provides professional support for individuals, entrepreneurs and families through one trusted, convenient service experience.",
  "hero.book": "Book a Consultation",
  "hero.w4": "W4 Calculator",
  "hero.trust1a": "Professional",
  "hero.trust1b": "guidance",
  "hero.trust2a": "Secure",
  "hero.trust2b": "handling",
  "hero.trust3a": "Direct",
  "hero.trust3b": "support",
  "hero.float1.title": "Tax Services",
  "hero.float1.text": "Preparation, filing & guidance",
  "hero.float2.title": "Multi-Service",
  "hero.float2.text": "One relationship. More solutions.",
  "hero.logoAlt": "Prime Core Investment Inmobiliaria logo",

  "stats.1": "Trusted point of contact",
  "stats.2": "Core service categories",
  "stats.3": "Bilingual-ready experience",
  "stats.4": "Year-round client support",

  "pricing.eyebrow": "Tax Prep Pricing",
  "pricing.title": "Confident filing, from start to finish.",
  "pricing.copy":
    "Not sure where to start? Take our 2-question quiz and find the right tax prep option for you in 30 seconds.",
  "pricing.quiz": "Take the 2-Question Quiz",
  "pricing.popular": "MOST POPULAR",
  "pricing.note": "+ State Additional",
  "pricing.start": "Get Started",
  "pricing.free.name": "FREE",
  "pricing.free.subtitle": "Free Federal",
  "pricing.free.desc":
    "Simple returns for W-2 income and eligible standard situations. See if you qualify.",
  "pricing.free.f1": "W-2 & Unemployment",
  "pricing.free.f2": "Current Students",
  "pricing.free.f3": "Child Tax Credit and more",
  "pricing.deluxe.name": "DELUXE",
  "pricing.deluxe.subtitle": "Home & Family",
  "pricing.deluxe.desc":
    "For taxes that get more complex – like childcare and property.",
  "pricing.deluxe.includes": "Everything in Free plus:",
  "pricing.deluxe.f1": "Home ownership",
  "pricing.deluxe.f2": "Child & dependent care",
  "pricing.deluxe.f3": "Health Savings Account (HSA)",
  "pricing.premier.name": "PREMIER",
  "pricing.premier.subtitle": "Investments",
  "pricing.premier.desc":
    "Good for those who earned income from investment assets.",
  "pricing.premier.includes": "Everything in Deluxe plus:",
  "pricing.premier.f1": "Selling stocks or crypto",
  "pricing.premier.f2": "Selling a home",
  "pricing.premier.f3": "Rental income",
  "pricing.self.name": "SELF-EMPLOYED",
  "pricing.self.subtitle": "Entrepreneur",
  "pricing.self.desc":
    "For business owners, freelancers, side hustlers, and gig workers.",
  "pricing.self.includes": "Everything in Premier plus:",
  "pricing.self.f1": "Contract, freelance, rideshare",
  "pricing.self.f2": "Owner / sole proprietor",
  "pricing.self.f3": "Have a partner? Ask about options",

  "services.eyebrow": "Our Services",
  "services.title": "One company. Multiple ways to help.",
  "services.copy":
    "Paulino Multiservices is positioned as a year-round service company, not a seasonal tax-only business. Clients can receive support across taxes, training, business services, documentation and professional consultations.",
  "services.request": "Request service →",
  "services.tax.title": "Tax Preparation",
  "services.tax.text":
    "Accurate individual and business tax preparation with clear guidance from intake through filing.",
  "services.training.title": "Tax Preparer Training",
  "services.training.text":
    "Practical instruction covering tax fundamentals, IRS rules, customer service and business growth.",
  "services.business.title": "Business Services",
  "services.business.text":
    "Support for new and growing businesses, including setup guidance, documentation and operating essentials.",
  "services.docs.title": "Document Services",
  "services.docs.text":
    "Professional assistance preparing, organizing and processing important personal and business documents.",
  "services.invest.title": "Investment & Property Support",
  "services.invest.text":
    "A dedicated starting point for real-estate, investment and property-related client inquiries.",
  "services.consult.title": "Personal Consultations",
  "services.consult.text":
    "One-on-one service designed around your specific situation, goals and next steps.",

  "process.eyebrow": "Simple Process",
  "process.title": "From question to solution.",
  "process.1.title": "Choose a service",
  "process.1.text": "Select the type of professional support you need.",
  "process.2.title": "Tell us your goal",
  "process.2.text": "Complete the short inquiry form with your information.",
  "process.3.title": "Get a consultation",
  "process.3.text": "We review your needs and identify any required documents.",
  "process.4.title": "Move forward",
  "process.4.text": "Receive clear next steps and personalized assistance.",

  "training.eyebrow": "Professional Training",
  "training.title": "Train as a tax preparer.",
  "training.copy":
    "A practical, results-focused program for people who want to build a professional skill, help clients and create an additional income opportunity.",
  "training.cta": "Ask About Training",
  "training.flyerAlt": "Tax preparer professional training flyer",
  "training.i1": "Fundamentals of tax preparation",
  "training.i2": "IRS rules and regulations",
  "training.i3": "Professional customer service",
  "training.i4": "Strategies to start and grow your business",
  "training.i5": "Clear, practical and results-focused instruction",

  "about.eyebrow": "About Paulino Multiservices",
  "about.title": "Professional service with a personal commitment.",
  "about.copy":
    "Led by Charlee Paulino, the company is positioned to serve clients beyond tax season. The expanded website creates one central destination for tax services, professional training, business assistance, documents and future service lines.",
  "about.i1": "Clear communication and client education",
  "about.i2": "Professional and confidential handling of information",
  "about.i3": "Flexible service structure designed to grow",

  "experience.eyebrow": "Client Experience",
  "experience.title": "Built around trust and clarity.",
  "experience.q1":
    "“The process was clear, organized and easy to understand from start to finish.”",
  "experience.a1": "Tax Service Client",
  "experience.q2":
    "“I appreciated having one reliable contact who could answer my questions and guide me.”",
  "experience.a2": "Business Service Client",
  "experience.q3":
    "“Professional service, excellent communication and real attention to detail.”",
  "experience.a3": "Consultation Client",

  "faq.eyebrow": "Frequently Asked Questions",
  "faq.title": "Common questions.",
  "faq.copy":
    "Contact Paulino Multiservices for information specific to your situation.",
  "faq.q1": "Do you only provide tax services?",
  "faq.a1":
    "No. Paulino Multiservices also provides tax training, business support, document services, consultations and additional professional services.",
  "faq.q2": "Can I book a consultation online?",
  "faq.a2":
    "Yes. Complete the contact form and the website will create a pre-filled WhatsApp inquiry for direct communication.",
  "faq.q3": "What documents should I prepare?",
  "faq.a3":
    "The required documents depend on the service. After your initial inquiry, you can receive a customized document checklist.",
  "faq.q4": "Is tax training available for beginners?",
  "faq.a4":
    "Yes. The training program covers tax fundamentals, IRS rules, customer service and strategies for building a tax preparation business.",

  "contact.eyebrow": "Contact",
  "contact.title": "Tell us how we can help.",
  "contact.copy":
    "Submit the form to begin a conversation. Your information will be placed into a pre-filled WhatsApp message for a faster response.",
  "contact.location": "Serving clients by appointment",
  "contact.name": "Full name",
  "contact.phone": "Phone number",
  "contact.email": "Email address",
  "contact.service": "Select a service",
  "contact.message": "How can we help?",
  "contact.submit": "Send Inquiry on WhatsApp",
  "contact.phoneTitle": "Enter a 10-digit US phone number",

  "footer.rights": "All rights reserved.",
  "footer.instagram": "Paulino Multiservices on Instagram",

  "lang.en": "EN",
  "lang.es": "ES",
  "lang.label": "Language",

  "booking.eyebrow": "Consultation Booking",
  "booking.close": "Close booking",
  "booking.welcome.title": "Let’s get you scheduled",
  "booking.service.title": "What do you need help with?",
  "booking.timing.title": "When works best?",
  "booking.details.title": "Your contact details",
  "booking.confirm.title": "Confirm your request",
  "booking.welcome.copy":
    "A short onboarding helps us prepare for your consultation and respond faster on WhatsApp.",
  "booking.point1": "Choose the service you need",
  "booking.point2": "Share your preferred time window",
  "booking.point3": "Send a ready-to-go inquiry in under a minute",
  "booking.cancel": "Cancel",
  "booking.back": "Back",
  "booking.start": "Start Onboarding",
  "booking.continue": "Continue",
  "booking.review": "Review",
  "booking.whatsapp": "WhatsApp",
  "booking.buy": "Buy Now",
  "booking.call": "Prefer to call? 347-873-7818",
  "booking.confirm.copy":
    "Send your request on WhatsApp, or buy a tax prep plan now with the checkout simulator.",
  "booking.confirm.whatsappCopy":
    "Tap continue to open WhatsApp with your consultation request ready to send.",
  "booking.field.name": "Full name",
  "booking.field.phone": "Phone",
  "booking.field.email": "Email (optional)",
  "booking.field.goal": "What would you like to accomplish?",
  "booking.placeholder.name": "Your name",
  "booking.placeholder.goal": "Briefly describe your goal",
  "booking.summary.service": "Service",
  "booking.summary.time": "Preferred time",
  "booking.summary.name": "Name",
  "booking.summary.phone": "Phone",
  "booking.summary.email": "Email",
  "booking.summary.goal": "Goal",
  "booking.timing.morning": "Morning",
  "booking.timing.morningHint": "9am – 12pm",
  "booking.timing.afternoon": "Afternoon",
  "booking.timing.afternoonHint": "12pm – 5pm",
  "booking.timing.evening": "Evening",
  "booking.timing.eveningHint": "5pm – 8pm",
  "booking.timing.flexible": "Flexible",
  "booking.timing.flexibleHint": "Any available time",
  "booking.wa.intro": "Hello, I would like to book a consultation.",
  "booking.wa.goalDefault": "I would like to schedule a consultation.",
  "booking.wa.service": "Service",
  "booking.wa.time": "Preferred time",
  "booking.wa.goal": "Goal",
  "booking.notProvided": "Not provided",

  "stripe.checkout": "Checkout",
  "stripe.sim": "Stripe Checkout Simulator",
  "stripe.plan": "Tax prep plan",
  "stripe.total": "Total due today",
  "stripe.secure": "Secure checkout · Demo mode",
  "stripe.email": "Email",
  "stripe.card": "Card information",
  "stripe.cardholder": "Cardholder name",
  "stripe.cardholderPh": "Full name on card",
  "stripe.pay": "Pay",
  "stripe.free": "Start free filing",
  "stripe.processing": "Processing…",
  "stripe.done": "Done",
  "stripe.successTitle": "Payment simulated",
  "stripe.successCopy":
    "No real charge was made. This is a demo Stripe checkout for Paulino Multiservices.",
  "stripe.amount": "Amount",
  "stripe.planLabel": "Plan",
  "stripe.disclaimer":
    "Simulator only — card details are not stored or charged. Use any 16-digit test number (e.g. 4242 4242 4242 4242).",
  "stripe.err.email": "Enter an email for the receipt.",
  "stripe.err.card": "Enter a valid 16-digit card number.",
  "stripe.err.expiry": "Enter a valid expiry (MM/YY).",
  "stripe.err.cvc": "Enter a valid CVC.",
  "stripe.close": "Close checkout",
  "stripe.brand": "Paulino Multiservices",
  "stripe.note": "+ State Additional",
  "stripe.free.name": "FREE",
  "stripe.free.subtitle": "Free Federal",
  "stripe.deluxe.name": "DELUXE",
  "stripe.deluxe.subtitle": "Home & Family",
  "stripe.premier.name": "PREMIER",
  "stripe.premier.subtitle": "Investments",
  "stripe.self.name": "SELF-EMPLOYED",
  "stripe.self.subtitle": "Entrepreneur",

  "w4.brand": "W-4 Calculator",
  "w4.close": "Close calculator",
  "w4.eyebrow": "Tax Planning Tool",
  "w4.title": "W-4 Calculator",
  "w4.titleAccent": " Adjust your paycheck or refund.",
  "w4.heroCopy":
    "Answer a few questions to estimate how Form W-4 changes can move money between your paycheck and your refund. This is an educational estimate — not a filed tax return or formal tax advice.",
  "w4.how": "How it works",
  "w4.s1.title": "Answer a few questions",
  "w4.s1.text": "About last year’s result, pay schedule, jobs, and dependents.",
  "w4.s2.title": "Choose your preference",
  "w4.s2.text": "More money in each paycheck, or a larger refund later.",
  "w4.s3.title": "Review next steps",
  "w4.s3.text": "Get an estimate and guidance for updating Form W-4 with payroll.",
  "w4.note":
    "Takes about 5 minutes. Your situation may vary. For complex cases or 4+ jobs, use the",
  "w4.irs": "IRS W-4 estimator",
  "w4.orTalk": "or talk with Paulino Multiservices.",
  "w4.start": "Start Calculator",
  "w4.back": "Back",
  "w4.continue": "Continue",
  "w4.resultTitle": "On my most recent tax return…",
  "w4.resultLead": "What happened when you filed this year?",
  "w4.refund": "I got a refund",
  "w4.refundHint": "IRS paid me money back",
  "w4.owed": "I owed taxes",
  "w4.owedHint": "I paid a balance due",
  "w4.amountRefund": "How much was your refund?",
  "w4.amountOwed": "How much did you owe?",
  "w4.amount": "Amount",
  "w4.goalTitle": "What kind of refund do you want next year?",
  "w4.goal.biggerRefund": "Bigger refund",
  "w4.goal.biggerRefundHint": "Slightly smaller paycheck",
  "w4.goal.biggerPaycheck": "Bigger paycheck",
  "w4.goal.biggerPaycheckHint": "Smaller refund",
  "w4.goal.same": "About the same",
  "w4.goal.sameHint": "Keep last year’s balance",
  "w4.goal.zero": "As close to zero as possible",
  "w4.goal.zeroHint": "Minimize IRS holding your money",
  "w4.payTitle": "For your main job, how often do you get paid?",
  "w4.pay.weekly": "Every week",
  "w4.pay.weeklyHint": "52 paychecks",
  "w4.pay.biweekly": "Every 2 weeks",
  "w4.pay.biweeklyHint": "26 paychecks",
  "w4.pay.semi": "Twice a month",
  "w4.pay.semiHint": "24 paychecks",
  "w4.pay.monthly": "Once a month",
  "w4.pay.monthlyHint": "12 paychecks",
  "w4.adjustTitle": "Adjust your target",
  "w4.adjustLead":
    "Moving money between paycheck and refund does not create extra money — it changes when you receive it.",
  "w4.targetRefund": "Target refund",
  "w4.targetRefundSize": "Target refund size",
  "w4.paycheckChange": "Paycheck change",
  "w4.nextRefund": "Estimated next refund",
  "w4.filingTitle": "What is your filing status?",
  "w4.filingLead": "Use the status you expect on next year’s return.",
  "w4.filing.single": "Single or Married Filing Separately",
  "w4.filing.joint": "Married Filing Jointly",
  "w4.filing.head": "Head of Household",
  "w4.jobsTitle": "How many jobs do you expect this year?",
  "w4.jobs.1": "1 job",
  "w4.jobs.n": "{n} jobs",
  "w4.jobs.4": "4+ jobs",
  "w4.jobs.4note": "For 4 or more jobs, we recommend the",
  "w4.jobs.4or": "or a consultation with Paulino Multiservices.",
  "w4.income": "Estimated income this year (highest-paying job first)",
  "w4.depsTitle": "Dependents",
  "w4.depsTotal": "Total dependents",
  "w4.depsUnder": "Under age 17",
  "w4.otherTitle": "Other income",
  "w4.otherLead":
    "Interest, dividends, retirement income, gambling winnings, and similar amounts outside W-2 wages.",
  "w4.yes": "Yes",
  "w4.no": "No",
  "w4.otherAmount": "Estimated other income",
  "w4.seeEstimate": "See Estimate",
  "w4.summaryTitle": "Your W-4 estimate",
  "w4.lastYear": "Last year",
  "w4.owedLabel": "Owed ",
  "w4.refundLabel": "Refund ",
  "w4.estNext": "Estimated next refund / balance",
  "w4.paycheckApprox": "Approx. paycheck change",
  "w4.perPeriod": "/ pay period",
  "w4.filingStatus": "Filing status",
  "w4.jobsIncome": "Jobs / income",
  "w4.dependents": "Dependents",
  "w4.depsSummary": "{total} total · {under} under 17",
  "w4.nextSteps": "Next steps",
  "w4.step1": "Download the official Form W-4 from the IRS.",
  "w4.step2": "Review withholdings with your payroll department.",
  "w4.step3": "Optional: have Paulino Multiservices review your numbers.",
  "w4.irsForm": "IRS Form W-4",
  "w4.review": "Review with Paulino",
  "w4.disclaimer":
    "This calculator provides educational estimates only and does not constitute tax, legal, or financial advice.",
  "w4.startOver": "Start Over",
  "w4.wa.intro": "Hi, I used the W-4 Calculator on your site.",
  "w4.wa.last": "Last year",
  "w4.wa.goal": "Goal",
  "w4.wa.pay": "Pay frequency",
  "w4.wa.filing": "Filing status",
  "w4.wa.jobs": "Jobs",
  "w4.wa.income": "Estimated income",
  "w4.wa.deps": "Dependents",
  "w4.wa.est": "Estimated next refund",
  "w4.wa.change": "Paycheck change",
  "w4.wa.help": "I'd like help reviewing my W-4.",
};

const es: Dictionary = {
  ...en,
  "brand.tag": "LLC · SERVICIOS PROFESIONALES",
  "nav.services": "Servicios",
  "nav.pricing": "Precios",
  "nav.w4": "Calculadora W-4",
  "nav.training": "Capacitación",
  "nav.about": "Nosotros",
  "nav.faq": "Preguntas",
  "nav.call": "Llamar",
  "nav.start": "Comenzar",
  "nav.open": "Abrir menú de navegación",
  "nav.close": "Cerrar menú de navegación",
  "nav.mobile": "Navegación móvil",
  "nav.primary": "Navegación principal",

  "hero.title1": "Más que impuestos.",
  "hero.title2": "Un socio para avanzar.",
  "hero.copy":
    "Paulino Multiservices ofrece apoyo profesional a personas, emprendedores y familias a través de una experiencia de servicio confiable y conveniente.",
  "hero.book": "Reservar consulta",
  "hero.w4": "Calculadora W-4",
  "hero.trust1a": "Orientación",
  "hero.trust1b": "profesional",
  "hero.trust2a": "Manejo",
  "hero.trust2b": "seguro",
  "hero.trust3a": "Apoyo",
  "hero.trust3b": "directo",
  "hero.float1.title": "Servicios de impuestos",
  "hero.float1.text": "Preparación, presentación y guía",
  "hero.float2.title": "Multiservicios",
  "hero.float2.text": "Una relación. Más soluciones.",
  "hero.logoAlt": "Logo de Prime Core Investment Inmobiliaria",

  "stats.1": "Punto de contacto de confianza",
  "stats.2": "Categorías principales de servicio",
  "stats.3": "Experiencia lista en bilingüe",
  "stats.4": "Apoyo a clientes todo el año",

  "pricing.eyebrow": "Precios de impuestos",
  "pricing.title": "Presentación confiada, de inicio a fin.",
  "pricing.copy":
    "¿No sabe por dónde empezar? Responda nuestro cuestionario de 2 preguntas y encuentre la opción ideal en 30 segundos.",
  "pricing.quiz": "Hacer el cuestionario",
  "pricing.popular": "MÁS POPULAR",
  "pricing.note": "+ Impuesto estatal adicional",
  "pricing.start": "Comenzar",
  "pricing.free.name": "GRATIS",
  "pricing.free.subtitle": "Federal gratis",
  "pricing.free.desc":
    "Declaraciones simples con ingresos W-2 y situaciones estándar elegibles. Vea si califica.",
  "pricing.free.f1": "W-2 y desempleo",
  "pricing.free.f2": "Estudiantes actuales",
  "pricing.free.f3": "Crédito tributario por hijos y más",
  "pricing.deluxe.name": "DELUXE",
  "pricing.deluxe.subtitle": "Hogar y familia",
  "pricing.deluxe.desc":
    "Para impuestos más complejos, como cuidado infantil y propiedad.",
  "pricing.deluxe.includes": "Todo lo de Gratis más:",
  "pricing.deluxe.f1": "Propiedad de vivienda",
  "pricing.deluxe.f2": "Cuidado de hijos y dependientes",
  "pricing.deluxe.f3": "Cuenta de ahorros de salud (HSA)",
  "pricing.premier.name": "PREMIER",
  "pricing.premier.subtitle": "Inversiones",
  "pricing.premier.desc":
    "Ideal si obtuvo ingresos de activos de inversión.",
  "pricing.premier.includes": "Todo lo de Deluxe más:",
  "pricing.premier.f1": "Venta de acciones o cripto",
  "pricing.premier.f2": "Venta de una casa",
  "pricing.premier.f3": "Ingresos por alquiler",
  "pricing.self.name": "AUTOEMPLEADO",
  "pricing.self.subtitle": "Emprendedor",
  "pricing.self.desc":
    "Para dueños de negocio, freelancers, trabajos extras y trabajadores de apps.",
  "pricing.self.includes": "Todo lo de Premier más:",
  "pricing.self.f1": "Contrato, freelance, rideshare",
  "pricing.self.f2": "Dueño / propietario único",
  "pricing.self.f3": "¿Tiene socio? Pregunte por opciones",

  "services.eyebrow": "Nuestros servicios",
  "services.title": "Una empresa. Múltiples formas de ayudar.",
  "services.copy":
    "Paulino Multiservices está pensada como una empresa de servicio todo el año, no solo en temporada de impuestos. Los clientes reciben apoyo en impuestos, capacitación, servicios empresariales, documentos y consultas profesionales.",
  "services.request": "Solicitar servicio →",
  "services.tax.title": "Preparación de impuestos",
  "services.tax.text":
    "Preparación precisa de impuestos individuales y empresariales con guía clara desde el inicio hasta la presentación.",
  "services.training.title": "Capacitación de preparadores",
  "services.training.text":
    "Instrucción práctica sobre fundamentos tributarios, reglas del IRS, servicio al cliente y crecimiento del negocio.",
  "services.business.title": "Servicios empresariales",
  "services.business.text":
    "Apoyo para negocios nuevos y en crecimiento, incluyendo guía de apertura, documentación y lo esencial para operar.",
  "services.docs.title": "Servicios de documentos",
  "services.docs.text":
    "Asistencia profesional para preparar, organizar y procesar documentos personales y empresariales importantes.",
  "services.invest.title": "Inversión y propiedad",
  "services.invest.text":
    "Un punto de partida dedicado para consultas de bienes raíces, inversión y propiedad.",
  "services.consult.title": "Consultas personales",
  "services.consult.text":
    "Atención individual diseñada según su situación, metas y próximos pasos.",

  "process.eyebrow": "Proceso simple",
  "process.title": "De la pregunta a la solución.",
  "process.1.title": "Elija un servicio",
  "process.1.text": "Seleccione el tipo de apoyo profesional que necesita.",
  "process.2.title": "Cuéntenos su meta",
  "process.2.text": "Complete el formulario breve con su información.",
  "process.3.title": "Obtenga una consulta",
  "process.3.text": "Revisamos sus necesidades e identificamos documentos requeridos.",
  "process.4.title": "Avance con claridad",
  "process.4.text": "Reciba próximos pasos claros y asistencia personalizada.",

  "training.eyebrow": "Capacitación profesional",
  "training.title": "Capacítese como preparador de impuestos.",
  "training.copy":
    "Un programa práctico y enfocado en resultados para quienes quieren desarrollar una habilidad profesional, ayudar clientes y crear ingresos adicionales.",
  "training.cta": "Preguntar por la capacitación",
  "training.flyerAlt": "Folleto de capacitación profesional de preparadores de impuestos",
  "training.i1": "Fundamentos de la preparación de impuestos",
  "training.i2": "Reglas y regulaciones del IRS",
  "training.i3": "Servicio al cliente profesional",
  "training.i4": "Estrategias para iniciar y hacer crecer su negocio",
  "training.i5": "Instrucción clara, práctica y orientada a resultados",

  "about.eyebrow": "Sobre Paulino Multiservices",
  "about.title": "Servicio profesional con compromiso personal.",
  "about.copy":
    "Dirigida por Charlee Paulino, la empresa está posicionada para servir más allá de la temporada de impuestos. El sitio centraliza impuestos, capacitación, apoyo empresarial, documentos y futuras líneas de servicio.",
  "about.i1": "Comunicación clara y educación al cliente",
  "about.i2": "Manejo profesional y confidencial de la información",
  "about.i3": "Estructura flexible diseñada para crecer",

  "experience.eyebrow": "Experiencia del cliente",
  "experience.title": "Construido sobre confianza y claridad.",
  "experience.q1":
    "“El proceso fue claro, organizado y fácil de entender de principio a fin.”",
  "experience.a1": "Cliente de impuestos",
  "experience.q2":
    "“Aprecié tener un contacto confiable que respondiera mis preguntas y me guiara.”",
  "experience.a2": "Cliente de servicios empresariales",
  "experience.q3":
    "“Servicio profesional, excelente comunicación y verdadera atención al detalle.”",
  "experience.a3": "Cliente de consulta",

  "faq.eyebrow": "Preguntas frecuentes",
  "faq.title": "Preguntas comunes.",
  "faq.copy":
    "Contacte a Paulino Multiservices para información específica a su situación.",
  "faq.q1": "¿Solo ofrecen servicios de impuestos?",
  "faq.a1":
    "No. Paulino Multiservices también ofrece capacitación tributaria, apoyo empresarial, documentos, consultas y otros servicios profesionales.",
  "faq.q2": "¿Puedo reservar una consulta en línea?",
  "faq.a2":
    "Sí. Complete el formulario y el sitio creará un mensaje de WhatsApp prediligenciado para comunicación directa.",
  "faq.q3": "¿Qué documentos debo preparar?",
  "faq.a3":
    "Los documentos dependen del servicio. Después de su consulta inicial, puede recibir una lista personalizada.",
  "faq.q4": "¿Hay capacitación tributaria para principiantes?",
  "faq.a4":
    "Sí. El programa cubre fundamentos, reglas del IRS, servicio al cliente y estrategias para construir un negocio de preparación de impuestos.",

  "contact.eyebrow": "Contacto",
  "contact.title": "Cuéntenos cómo podemos ayudar.",
  "contact.copy":
    "Envíe el formulario para iniciar la conversación. Su información se colocará en un mensaje de WhatsApp prediligenciado para una respuesta más rápida.",
  "contact.location": "Atención a clientes con cita",
  "contact.name": "Nombre completo",
  "contact.phone": "Número de teléfono",
  "contact.email": "Correo electrónico",
  "contact.service": "Seleccione un servicio",
  "contact.message": "¿Cómo podemos ayudar?",
  "contact.submit": "Enviar consulta por WhatsApp",
  "contact.phoneTitle": "Ingrese un teléfono de EE. UU. de 10 dígitos",

  "footer.rights": "Todos los derechos reservados.",
  "footer.instagram": "Paulino Multiservices en Instagram",

  "booking.eyebrow": "Reserva de consulta",
  "booking.close": "Cerrar reserva",
  "booking.welcome.title": "Vamos a agendarlo",
  "booking.service.title": "¿En qué necesita ayuda?",
  "booking.timing.title": "¿Qué horario le conviene?",
  "booking.details.title": "Sus datos de contacto",
  "booking.confirm.title": "Confirme su solicitud",
  "booking.welcome.copy":
    "Un breve proceso nos ayuda a preparar su consulta y responder más rápido por WhatsApp.",
  "booking.point1": "Elija el servicio que necesita",
  "booking.point2": "Comparta su horario preferido",
  "booking.point3": "Envíe una consulta lista en menos de un minuto",
  "booking.cancel": "Cancelar",
  "booking.back": "Atrás",
  "booking.start": "Comenzar registro",
  "booking.continue": "Continuar",
  "booking.review": "Revisar",
  "booking.whatsapp": "WhatsApp",
  "booking.buy": "Comprar ahora",
  "booking.call": "¿Prefiere llamar? 347-873-7818",
  "booking.confirm.copy":
    "Envíe su solicitud por WhatsApp o compre un plan de impuestos ahora con el simulador de pago.",
  "booking.field.name": "Nombre completo",
  "booking.field.phone": "Teléfono",
  "booking.field.email": "Correo (opcional)",
  "booking.field.goal": "¿Qué le gustaría lograr?",
  "booking.placeholder.name": "Su nombre",
  "booking.placeholder.goal": "Describa brevemente su meta",
  "booking.summary.service": "Servicio",
  "booking.summary.time": "Horario preferido",
  "booking.summary.name": "Nombre",
  "booking.summary.phone": "Teléfono",
  "booking.summary.email": "Correo",
  "booking.summary.goal": "Meta",
  "booking.timing.morning": "Mañana",
  "booking.timing.morningHint": "9am – 12pm",
  "booking.timing.afternoon": "Tarde",
  "booking.timing.afternoonHint": "12pm – 5pm",
  "booking.timing.evening": "Noche",
  "booking.timing.eveningHint": "5pm – 8pm",
  "booking.timing.flexible": "Flexible",
  "booking.timing.flexibleHint": "Cualquier horario disponible",
  "booking.wa.intro": "Hola, me gustaría reservar una consulta.",
  "booking.wa.goalDefault": "Me gustaría programar una consulta.",
  "booking.wa.service": "Servicio",
  "booking.wa.time": "Horario preferido",
  "booking.wa.goal": "Meta",
  "booking.notProvided": "No proporcionado",

  "stripe.checkout": "Pago",
  "stripe.sim": "Simulador de Stripe Checkout",
  "stripe.plan": "Plan de impuestos",
  "stripe.total": "Total a pagar hoy",
  "stripe.secure": "Pago seguro · Modo demo",
  "stripe.email": "Correo",
  "stripe.card": "Información de la tarjeta",
  "stripe.cardholder": "Nombre en la tarjeta",
  "stripe.cardholderPh": "Nombre completo en la tarjeta",
  "stripe.pay": "Pagar",
  "stripe.free": "Comenzar presentación gratis",
  "stripe.processing": "Procesando…",
  "stripe.done": "Listo",
  "stripe.successTitle": "Pago simulado",
  "stripe.successCopy":
    "No se realizó ningún cargo real. Este es un checkout demo de Stripe para Paulino Multiservices.",
  "stripe.amount": "Monto",
  "stripe.planLabel": "Plan",
  "stripe.disclaimer":
    "Solo simulador — los datos de tarjeta no se guardan ni se cobran. Use cualquier número de 16 dígitos (p. ej. 4242 4242 4242 4242).",
  "stripe.err.email": "Ingrese un correo para el recibo.",
  "stripe.err.card": "Ingrese un número de tarjeta válido de 16 dígitos.",
  "stripe.err.expiry": "Ingrese una fecha válida (MM/AA).",
  "stripe.err.cvc": "Ingrese un CVC válido.",
  "stripe.close": "Cerrar pago",
  "stripe.brand": "Paulino Multiservices",
  "stripe.note": "+ Impuesto estatal adicional",
  "stripe.free.name": "GRATIS",
  "stripe.free.subtitle": "Federal gratis",
  "stripe.deluxe.name": "DELUXE",
  "stripe.deluxe.subtitle": "Hogar y familia",
  "stripe.premier.name": "PREMIER",
  "stripe.premier.subtitle": "Inversiones",
  "stripe.self.name": "AUTOEMPLEADO",
  "stripe.self.subtitle": "Emprendedor",

  "w4.brand": "Calculadora W-4",
  "w4.close": "Cerrar calculadora",
  "w4.eyebrow": "Herramienta de planificación tributaria",
  "w4.title": "Calculadora W-4",
  "w4.titleAccent": " Ajuste su cheque o su reembolso.",
  "w4.heroCopy":
    "Responda algunas preguntas para estimar cómo los cambios del Formulario W-4 mueven dinero entre su cheque y su reembolso. Es una estimación educativa — no una declaración presentada ni asesoría formal.",
  "w4.how": "Cómo funciona",
  "w4.s1.title": "Responda algunas preguntas",
  "w4.s1.text": "Sobre el resultado del año pasado, pago, empleos y dependientes.",
  "w4.s2.title": "Elija su preferencia",
  "w4.s2.text": "Más dinero en cada cheque, o un reembolso mayor después.",
  "w4.s3.title": "Revise los próximos pasos",
  "w4.s3.text": "Obtenga una estimación y guía para actualizar el W-4 con nómina.",
  "w4.note":
    "Toma unos 5 minutos. Su situación puede variar. En casos complejos o 4+ empleos, use el",
  "w4.irs": "estimador W-4 del IRS",
  "w4.orTalk": "o hable con Paulino Multiservices.",
  "w4.start": "Iniciar calculadora",
  "w4.back": "Atrás",
  "w4.continue": "Continuar",
  "w4.resultTitle": "En mi declaración más reciente…",
  "w4.resultLead": "¿Qué ocurrió cuando presentó este año?",
  "w4.refund": "Recibí un reembolso",
  "w4.refundHint": "El IRS me devolvió dinero",
  "w4.owed": "Debí impuestos",
  "w4.owedHint": "Pagué un saldo pendiente",
  "w4.amountRefund": "¿De cuánto fue su reembolso?",
  "w4.amountOwed": "¿Cuánto debió?",
  "w4.amount": "Monto",
  "w4.goalTitle": "¿Qué tipo de reembolso quiere el próximo año?",
  "w4.goal.biggerRefund": "Mayor reembolso",
  "w4.goal.biggerRefundHint": "Cheque un poco más pequeño",
  "w4.goal.biggerPaycheck": "Mayor cheque",
  "w4.goal.biggerPaycheckHint": "Reembolso más pequeño",
  "w4.goal.same": "Más o menos igual",
  "w4.goal.sameHint": "Mantener el balance del año pasado",
  "w4.goal.zero": "Lo más cerca de cero posible",
  "w4.goal.zeroHint": "Minimizar que el IRS retenga su dinero",
  "w4.payTitle": "En su trabajo principal, ¿cada cuánto le pagan?",
  "w4.pay.weekly": "Cada semana",
  "w4.pay.weeklyHint": "52 cheques",
  "w4.pay.biweekly": "Cada 2 semanas",
  "w4.pay.biweeklyHint": "26 cheques",
  "w4.pay.semi": "Dos veces al mes",
  "w4.pay.semiHint": "24 cheques",
  "w4.pay.monthly": "Una vez al mes",
  "w4.pay.monthlyHint": "12 cheques",
  "w4.adjustTitle": "Ajuste su meta",
  "w4.adjustLead":
    "Mover dinero entre el cheque y el reembolso no crea dinero extra — cambia cuándo lo recibe.",
  "w4.targetRefund": "Reembolso objetivo",
  "w4.targetRefundSize": "Tamaño del reembolso objetivo",
  "w4.paycheckChange": "Cambio en el cheque",
  "w4.nextRefund": "Reembolso estimado siguiente",
  "w4.filingTitle": "¿Cuál es su estado civil tributario?",
  "w4.filingLead": "Use el estado que espera en la declaración del próximo año.",
  "w4.filing.single": "Soltero o casado presentando por separado",
  "w4.filing.joint": "Casado presentando en conjunto",
  "w4.filing.head": "Cabeza de familia",
  "w4.jobsTitle": "¿Cuántos empleos espera este año?",
  "w4.jobs.1": "1 empleo",
  "w4.jobs.n": "{n} empleos",
  "w4.jobs.4": "4+ empleos",
  "w4.jobs.4note": "Si tiene 4 o más empleos, recomendamos el",
  "w4.jobs.4or": "o una consulta con Paulino Multiservices.",
  "w4.income": "Ingreso estimado este año (el de mayor pago primero)",
  "w4.depsTitle": "Dependientes",
  "w4.depsTotal": "Total de dependientes",
  "w4.depsUnder": "Menores de 17",
  "w4.otherTitle": "Otros ingresos",
  "w4.otherLead":
    "Intereses, dividendos, jubilación, ganancias de juego y montos similares fuera de salarios W-2.",
  "w4.yes": "Sí",
  "w4.no": "No",
  "w4.otherAmount": "Otros ingresos estimados",
  "w4.seeEstimate": "Ver estimación",
  "w4.summaryTitle": "Su estimación W-4",
  "w4.lastYear": "El año pasado",
  "w4.owedLabel": "Debió ",
  "w4.refundLabel": "Reembolso ",
  "w4.estNext": "Reembolso / saldo estimado siguiente",
  "w4.paycheckApprox": "Cambio aproximado del cheque",
  "w4.perPeriod": "/ período de pago",
  "w4.filingStatus": "Estado civil tributario",
  "w4.jobsIncome": "Empleos / ingreso",
  "w4.dependents": "Dependientes",
  "w4.depsSummary": "{total} en total · {under} menores de 17",
  "w4.nextSteps": "Próximos pasos",
  "w4.step1": "Descargue el Formulario W-4 oficial del IRS.",
  "w4.step2": "Revise las retenciones con su departamento de nómina.",
  "w4.step3": "Opcional: haga que Paulino Multiservices revise sus números.",
  "w4.irsForm": "Formulario W-4 del IRS",
  "w4.review": "Revisar con Paulino",
  "w4.disclaimer":
    "Esta calculadora ofrece estimaciones educativas únicamente y no constituye asesoría tributaria, legal ni financiera.",
  "w4.startOver": "Empezar de nuevo",
  "w4.wa.intro": "Hola, usé la Calculadora W-4 en su sitio.",
  "w4.wa.last": "El año pasado",
  "w4.wa.goal": "Meta",
  "w4.wa.pay": "Frecuencia de pago",
  "w4.wa.filing": "Estado civil tributario",
  "w4.wa.jobs": "Empleos",
  "w4.wa.income": "Ingreso estimado",
  "w4.wa.deps": "Dependientes",
  "w4.wa.est": "Reembolso estimado siguiente",
  "w4.wa.change": "Cambio del cheque",
  "w4.wa.help": "Me gustaría ayuda revisando mi W-4.",
};

const dictionaries: Record<Locale, Dictionary> = { en, es };

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("pm-locale");
    if (saved === "en" || saved === "es") setLocaleState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    window.localStorage.setItem("pm-locale", locale);
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) => {
      let value = dictionaries[locale][key] ?? dictionaries.en[key] ?? key;
      if (vars) {
        for (const [name, raw] of Object.entries(vars)) {
          value = value.replaceAll(`{${name}}`, String(raw));
        }
      }
      return value;
    },
    [locale]
  );

  const value = useMemo(
    () => ({ locale, setLocale, t }),
    [locale, setLocale, t]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
