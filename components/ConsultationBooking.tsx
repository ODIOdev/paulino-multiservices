"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { useLanguage } from "../lib/i18n";
import StripeCheckoutSimulator from "./StripeCheckoutSimulator";

type Step = "welcome" | "service" | "timing" | "details" | "confirm";

const SERVICE_OPTIONS = [
  { id: "tax", labelKey: "services.tax.title" },
  { id: "training", labelKey: "services.training.title" },
  { id: "business", labelKey: "services.business.title" },
  { id: "docs", labelKey: "services.docs.title" },
  { id: "invest", labelKey: "services.invest.title" },
  { id: "consult", labelKey: "services.consult.title" },
] as const;

const TIMING_OPTIONS = [
  {
    value: "morning",
    labelKey: "booking.timing.morning",
    hintKey: "booking.timing.morningHint",
  },
  {
    value: "afternoon",
    labelKey: "booking.timing.afternoon",
    hintKey: "booking.timing.afternoonHint",
  },
  {
    value: "evening",
    labelKey: "booking.timing.evening",
    hintKey: "booking.timing.eveningHint",
  },
  {
    value: "flexible",
    labelKey: "booking.timing.flexible",
    hintKey: "booking.timing.flexibleHint",
  },
] as const;

function formatPhoneNumber(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 10);

  if (digits.length === 0) return "";
  if (digits.length < 4) return `(${digits}`;
  if (digits.length < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;

  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

type ConsultationBookingProps = {
  open: boolean;
  onClose: () => void;
};

export default function ConsultationBooking({
  open,
  onClose,
}: ConsultationBookingProps) {
  const { t } = useLanguage();
  const [step, setStep] = useState<Step>("welcome");
  const [service, setService] = useState("");
  const [timing, setTiming] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [goal, setGoal] = useState("");
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const timingOptions = useMemo(
    () =>
      TIMING_OPTIONS.map((option) => ({
        value: option.value,
        label: t(option.labelKey),
        hint: t(option.hintKey),
      })),
    [t]
  );

  const serviceLabel = useMemo(() => {
    const option = SERVICE_OPTIONS.find((item) => item.id === service);
    return option ? t(option.labelKey) : service;
  }, [service, t]);

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setStep("welcome");
      setService("");
      setTiming("");
      setName("");
      setPhone("");
      setEmail("");
      setGoal("");
    }
  }, [open]);

  if (!open) return null;

  const timingLabel =
    timingOptions.find((option) => option.value === timing)?.label || timing;

  const canContinueDetails =
    name.trim().length > 1 && phone.replace(/\D/g, "").length === 10;

  const openWhatsApp = () => {
    const message = `
${t("booking.wa.intro")}

${t("booking.summary.name")}: ${name}
${t("booking.summary.phone")}: ${phone}
${t("booking.summary.email")}: ${email || t("booking.notProvided")}
${t("booking.wa.service")}: ${serviceLabel}
${t("booking.wa.time")}: ${timingLabel}
${t("booking.wa.goal")}: ${goal || t("booking.wa.goalDefault")}
    `.trim();

    window.open(
      `https://wa.me/13478737818?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
    onClose();
  };

  return (
    <div className="booking-overlay" role="presentation" onClick={onClose}>
      <div
        className="booking-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="booking-top">
          <div>
            <div className="eyebrow">{t("booking.eyebrow")}</div>
            <h2 id="booking-title">
              {step === "welcome" && t("booking.welcome.title")}
              {step === "service" && t("booking.service.title")}
              {step === "timing" && t("booking.timing.title")}
              {step === "details" && t("booking.details.title")}
              {step === "confirm" && t("booking.confirm.title")}
            </h2>
          </div>

          <button
            className="booking-close"
            type="button"
            aria-label={t("booking.close")}
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        <div className="booking-progress" aria-hidden="true">
          {(["welcome", "service", "timing", "details", "confirm"] as Step[]).map(
            (item, index) => (
              <span
                key={item}
                className={
                  (
                    ["welcome", "service", "timing", "details", "confirm"] as Step[]
                  ).indexOf(step) >= index
                    ? "is-active"
                    : ""
                }
              />
            )
          )}
        </div>

        <div className="booking-body">
          {step === "welcome" && (
            <>
              <p className="booking-copy">{t("booking.welcome.copy")}</p>
              <div className="booking-points">
                <div>
                  <CalendarDays size={18} />
                  <span>{t("booking.point1")}</span>
                </div>
                <div>
                  <Clock3 size={18} />
                  <span>{t("booking.point2")}</span>
                </div>
                <div>
                  <CheckCircle2 size={18} />
                  <span>{t("booking.point3")}</span>
                </div>
              </div>
            </>
          )}

          {step === "service" && (
            <div className="booking-options">
              {SERVICE_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className={service === option.id ? "is-active" : ""}
                  onClick={() => setService(option.id)}
                >
                  {t(option.labelKey)}
                </button>
              ))}
            </div>
          )}

          {step === "timing" && (
            <div className="booking-options booking-options-grid">
              {timingOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className={timing === option.value ? "is-active" : ""}
                  onClick={() => setTiming(option.value)}
                >
                  <strong>{option.label}</strong>
                  <span>{option.hint}</span>
                </button>
              ))}
            </div>
          )}

          {step === "details" && (
            <div className="booking-form">
              <label>
                <span>{t("booking.field.name")}</span>
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder={t("booking.placeholder.name")}
                  autoComplete="name"
                />
              </label>
              <label>
                <span>{t("booking.field.phone")}</span>
                <input
                  type="tel"
                  inputMode="numeric"
                  value={phone}
                  onChange={(event) =>
                    setPhone(formatPhoneNumber(event.target.value))
                  }
                  placeholder="(555) 123-4567"
                  autoComplete="tel"
                  maxLength={14}
                />
              </label>
              <label>
                <span>{t("booking.field.email")}</span>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@email.com"
                  autoComplete="email"
                />
              </label>
              <label>
                <span>{t("booking.field.goal")}</span>
                <textarea
                  value={goal}
                  onChange={(event) => setGoal(event.target.value)}
                  placeholder={t("booking.placeholder.goal")}
                  rows={3}
                />
              </label>
            </div>
          )}

          {step === "confirm" && (
            <div className="booking-summary">
              <div>
                <span>{t("booking.summary.service")}</span>
                <strong>{serviceLabel}</strong>
              </div>
              <div>
                <span>{t("booking.summary.time")}</span>
                <strong>{timingLabel}</strong>
              </div>
              <div>
                <span>{t("booking.summary.name")}</span>
                <strong>{name}</strong>
              </div>
              <div>
                <span>{t("booking.summary.phone")}</span>
                <strong>{phone}</strong>
              </div>
              {email && (
                <div>
                  <span>{t("booking.summary.email")}</span>
                  <strong>{email}</strong>
                </div>
              )}
              {goal && (
                <div className="full">
                  <span>{t("booking.summary.goal")}</span>
                  <strong>{goal}</strong>
                </div>
              )}
              <p>{t("booking.confirm.copy")}</p>
            </div>
          )}
        </div>

        <div className={`booking-footer${step === "confirm" ? " is-confirm" : ""}`}>
          {step === "confirm" ? (
            <>
              <div className="booking-row">
                <button
                  className="btn btn-outline"
                  type="button"
                  onClick={() => setStep("details")}
                >
                  <ArrowLeft size={17} />
                  {t("booking.back")}
                </button>
                <button
                  className="btn btn-outline btn-whatsapp"
                  type="button"
                  onClick={openWhatsApp}
                >
                  <MessageCircle size={17} />
                  {t("booking.whatsapp")}
                </button>
              </div>
              <button
                className="btn btn-primary booking-buy"
                type="button"
                onClick={() => setCheckoutOpen(true)}
              >
                <CreditCard size={17} />
                {t("booking.buy")}
              </button>
            </>
          ) : (
            <>
              {step !== "welcome" ? (
                <button
                  className="btn btn-outline"
                  type="button"
                  onClick={() => {
                    if (step === "service") setStep("welcome");
                    if (step === "timing") setStep("service");
                    if (step === "details") setStep("timing");
                  }}
                >
                  <ArrowLeft size={17} />
                  {t("booking.back")}
                </button>
              ) : (
                <button className="btn btn-outline" type="button" onClick={onClose}>
                  {t("booking.cancel")}
                </button>
              )}

              {step === "welcome" && (
                <button
                  className="btn btn-primary"
                  type="button"
                  onClick={() => setStep("service")}
                >
                  {t("booking.start")}
                  <ArrowRight size={17} />
                </button>
              )}

              {step === "service" && (
                <button
                  className="btn btn-primary"
                  type="button"
                  disabled={!service}
                  onClick={() => setStep("timing")}
                >
                  {t("booking.continue")}
                  <ArrowRight size={17} />
                </button>
              )}

              {step === "timing" && (
                <button
                  className="btn btn-primary"
                  type="button"
                  disabled={!timing}
                  onClick={() => setStep("details")}
                >
                  {t("booking.continue")}
                  <ArrowRight size={17} />
                </button>
              )}

              {step === "details" && (
                <button
                  className="btn btn-primary"
                  type="button"
                  disabled={!canContinueDetails}
                  onClick={() => setStep("confirm")}
                >
                  {t("booking.review")}
                  <ArrowRight size={17} />
                </button>
              )}
            </>
          )}
        </div>

        <a className="booking-call" href="tel:+13478737818">
          <Phone size={16} />
          {t("booking.call")}
        </a>
      </div>

      <StripeCheckoutSimulator
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        customerName={name}
        customerEmail={email}
        customerPhone={phone}
        service={service}
        serviceLabel={serviceLabel}
      />
    </div>
  );
}
