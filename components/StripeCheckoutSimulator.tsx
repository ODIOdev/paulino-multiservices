"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, CreditCard, Lock, X } from "lucide-react";
import { useLanguage } from "../lib/i18n";

export type CheckoutPlan = {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  note: string;
};

const CHECKOUT_PLAN_DEFS = [
  { id: "free", price: 0, nameKey: "stripe.free.name", subtitleKey: "stripe.free.subtitle" },
  {
    id: "deluxe",
    price: 59.99,
    nameKey: "stripe.deluxe.name",
    subtitleKey: "stripe.deluxe.subtitle",
  },
  {
    id: "premier",
    price: 99.99,
    nameKey: "stripe.premier.name",
    subtitleKey: "stripe.premier.subtitle",
  },
  {
    id: "self-employed",
    price: 109.99,
    nameKey: "stripe.self.name",
    subtitleKey: "stripe.self.subtitle",
  },
] as const;

function mapServiceToPlanId(service: string) {
  if (service === "invest") return "premier";
  if (service === "business" || service === "training") return "self-employed";
  if (service === "tax" || service === "docs") return "deluxe";
  return "deluxe";
}

function formatCardNumber(value: string) {
  return value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ")
    .trim();
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length < 3) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function currency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

type StripeCheckoutSimulatorProps = {
  open: boolean;
  onClose: () => void;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  service?: string;
  serviceLabel?: string;
  initialPlanId?: string;
};

export default function StripeCheckoutSimulator({
  open,
  onClose,
  customerName = "",
  customerEmail = "",
  customerPhone = "",
  service = "",
  serviceLabel = "",
  initialPlanId,
}: StripeCheckoutSimulatorProps) {
  const { t } = useLanguage();
  const checkoutPlans = useMemo<CheckoutPlan[]>(
    () =>
      CHECKOUT_PLAN_DEFS.map((item) => ({
        id: item.id,
        name: t(item.nameKey),
        subtitle: t(item.subtitleKey),
        price: item.price,
        note: t("stripe.note"),
      })),
    [t]
  );

  const [planId, setPlanId] = useState(
    initialPlanId || mapServiceToPlanId(service)
  );
  const [email, setEmail] = useState(customerEmail);
  const [cardName, setCardName] = useState(customerName);
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [processing, setProcessing] = useState(false);
  const [paid, setPaid] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;

    setPlanId(initialPlanId || mapServiceToPlanId(service));
    setEmail(customerEmail);
    setCardName(customerName);
    setCardNumber("");
    setExpiry("");
    setCvc("");
    setProcessing(false);
    setPaid(false);
    setError("");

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
  }, [open, onClose, customerEmail, customerName, service, initialPlanId]);

  if (!open) return null;

  const plan =
    checkoutPlans.find((item) => item.id === planId) || checkoutPlans[1];

  const pay = async () => {
    setError("");
    const digits = cardNumber.replace(/\s/g, "");

    if (!email.trim()) {
      setError(t("stripe.err.email"));
      return;
    }

    if (digits.length !== 16) {
      setError(t("stripe.err.card"));
      return;
    }

    if (expiry.length !== 5) {
      setError(t("stripe.err.expiry"));
      return;
    }

    if (cvc.length < 3) {
      setError(t("stripe.err.cvc"));
      return;
    }

    setProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 1400));
    setProcessing(false);
    setPaid(true);
  };

  return (
    <div
      className="stripe-overlay"
      role="presentation"
      onClick={(event) => {
        event.stopPropagation();
        onClose();
      }}
    >
      <div
        className="stripe-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="stripe-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="stripe-close"
          type="button"
          aria-label={t("stripe.close")}
          onClick={onClose}
        >
          <X size={18} />
        </button>

        <div className="stripe-layout">
          <aside className="stripe-summary">
            <div className="stripe-brand">{t("stripe.brand")}</div>
            <h2 id="stripe-title">{t("stripe.checkout")}</h2>
            <p className="stripe-sim-badge">{t("stripe.sim")}</p>

            <label className="stripe-plan-select">
              <span>{t("stripe.plan")}</span>
              <select
                value={planId}
                onChange={(event) => setPlanId(event.target.value)}
                disabled={paid}
              >
                {checkoutPlans.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} — {item.subtitle} ({currency(item.price)})
                  </option>
                ))}
              </select>
            </label>

            <div className="stripe-line">
              <div>
                <strong>{plan.subtitle}</strong>
                <span>
                  {plan.name}
                  {serviceLabel ? ` · ${serviceLabel}` : ""}
                </span>
              </div>
              <strong>{currency(plan.price)}</strong>
            </div>

            <div className="stripe-total">
              <span>{t("stripe.total")}</span>
              <strong>{currency(plan.price)}</strong>
            </div>
            <p className="stripe-note">{plan.note}</p>

            {(customerName || customerPhone) && (
              <div className="stripe-customer">
                {customerName && <div>{customerName}</div>}
                {customerPhone && <div>{customerPhone}</div>}
              </div>
            )}
          </aside>

          <section className="stripe-form-panel">
            {paid ? (
              <div className="stripe-success">
                <CheckCircle2 size={42} />
                <h3>{t("stripe.successTitle")}</h3>
                <p>{t("stripe.successCopy")}</p>
                <div className="stripe-receipt">
                  <div>
                    <span>{t("stripe.amount")}</span>
                    <strong>{currency(plan.price)}</strong>
                  </div>
                  <div>
                    <span>{t("stripe.planLabel")}</span>
                    <strong>
                      {plan.name} · {plan.subtitle}
                    </strong>
                  </div>
                  <div>
                    <span>{t("stripe.email")}</span>
                    <strong>{email}</strong>
                  </div>
                </div>
                <button className="stripe-pay" type="button" onClick={onClose}>
                  {t("stripe.done")}
                </button>
              </div>
            ) : (
              <>
                <div className="stripe-secure">
                  <Lock size={14} />
                  {t("stripe.secure")}
                </div>

                <label className="stripe-field">
                  <span>{t("stripe.email")}</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@email.com"
                    autoComplete="email"
                  />
                </label>

                <label className="stripe-field">
                  <span>{t("stripe.card")}</span>
                  <div className="stripe-card-box">
                    <div className="stripe-card-row">
                      <CreditCard size={18} />
                      <input
                        value={cardNumber}
                        onChange={(event) =>
                          setCardNumber(formatCardNumber(event.target.value))
                        }
                        placeholder="1234 1234 1234 1234"
                        inputMode="numeric"
                        autoComplete="cc-number"
                      />
                    </div>
                    <div className="stripe-card-split">
                      <input
                        value={expiry}
                        onChange={(event) =>
                          setExpiry(formatExpiry(event.target.value))
                        }
                        placeholder="MM / YY"
                        inputMode="numeric"
                        autoComplete="cc-exp"
                      />
                      <input
                        value={cvc}
                        onChange={(event) =>
                          setCvc(event.target.value.replace(/\D/g, "").slice(0, 4))
                        }
                        placeholder="CVC"
                        inputMode="numeric"
                        autoComplete="cc-csc"
                      />
                    </div>
                  </div>
                </label>

                <label className="stripe-field">
                  <span>{t("stripe.cardholder")}</span>
                  <input
                    value={cardName}
                    onChange={(event) => setCardName(event.target.value)}
                    placeholder={t("stripe.cardholderPh")}
                    autoComplete="cc-name"
                  />
                </label>

                {error && <p className="stripe-error">{error}</p>}

                <button
                  className="stripe-pay"
                  type="button"
                  disabled={processing}
                  onClick={pay}
                >
                  {processing
                    ? t("stripe.processing")
                    : plan.price === 0
                      ? t("stripe.free")
                      : `${t("stripe.pay")} ${currency(plan.price)}`}
                </button>

                <p className="stripe-disclaimer">{t("stripe.disclaimer")}</p>
              </>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
