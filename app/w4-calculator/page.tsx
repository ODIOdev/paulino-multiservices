"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Download,
  MessageCircle,
  SlidersHorizontal,
  X,
} from "lucide-react";
import LanguageToggle from "../../components/LanguageToggle";
import { useLanguage } from "../../lib/i18n";

type Step =
  | "intro"
  | "resultType"
  | "amount"
  | "goal"
  | "payFrequency"
  | "adjust"
  | "filingStatus"
  | "jobs"
  | "dependents"
  | "other"
  | "summary";

type ResultType = "refund" | "owed" | "";
type Goal = "bigger-refund" | "bigger-paycheck" | "same" | "zero" | "";
type PayFrequency = "weekly" | "biweekly" | "semimonthly" | "monthly" | "";
type FilingStatus = "single" | "married-joint" | "head" | "";

const PAYCHECKS: Record<Exclude<PayFrequency, "">, number> = {
  weekly: 52,
  biweekly: 26,
  semimonthly: 24,
  monthly: 12,
};

function currency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

function parseMoney(value: string) {
  const n = Number(value.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

export default function W4CalculatorPage() {
  const { t } = useLanguage();
  const [step, setStep] = useState<Step>("intro");
  const [resultType, setResultType] = useState<ResultType>("");
  const [amount, setAmount] = useState("");
  const [goal, setGoal] = useState<Goal>("");
  const [payFrequency, setPayFrequency] = useState<PayFrequency>("");
  const [desiredRefund, setDesiredRefund] = useState(3000);
  const [filingStatus, setFilingStatus] = useState<FilingStatus>("");
  const [jobCount, setJobCount] = useState("1");
  const [jobIncome, setJobIncome] = useState("");
  const [dependents, setDependents] = useState("0");
  const [under17, setUnder17] = useState("0");
  const [otherIncome, setOtherIncome] = useState("");
  const [hasOtherIncome, setHasOtherIncome] = useState<"yes" | "no" | "">("");

  const lastAmount = parseMoney(amount);
  const paychecks =
    payFrequency && payFrequency in PAYCHECKS
      ? PAYCHECKS[payFrequency as Exclude<PayFrequency, "">]
      : 26;

  const baselineRefund = resultType === "owed" ? -lastAmount : lastAmount;

  const estimates = useMemo(() => {
    let nextRefund = baselineRefund;

    if (goal === "bigger-refund") nextRefund = Math.max(baselineRefund, desiredRefund);
    if (goal === "bigger-paycheck")
      nextRefund = Math.min(baselineRefund, desiredRefund);
    if (goal === "same") nextRefund = baselineRefund;
    if (goal === "zero") nextRefund = 0;

    const refundDelta = nextRefund - baselineRefund;
    const paycheckChange = paychecks ? -refundDelta / paychecks : 0;

    return { nextRefund, refundDelta, paycheckChange };
  }, [baselineRefund, desiredRefund, goal, paychecks]);

  const goalOptions = useMemo(
    () =>
      [
        {
          value: "bigger-refund" as const,
          title: t("w4.goal.biggerRefund"),
          copy: t("w4.goal.biggerRefundHint"),
        },
        {
          value: "bigger-paycheck" as const,
          title: t("w4.goal.biggerPaycheck"),
          copy: t("w4.goal.biggerPaycheckHint"),
        },
        {
          value: "same" as const,
          title: t("w4.goal.same"),
          copy: t("w4.goal.sameHint"),
        },
        {
          value: "zero" as const,
          title: t("w4.goal.zero"),
          copy: t("w4.goal.zeroHint"),
        },
      ],
    [t]
  );

  const payFrequencyOptions = useMemo(
    () =>
      [
        {
          value: "weekly" as const,
          title: t("w4.pay.weekly"),
          copy: t("w4.pay.weeklyHint"),
        },
        {
          value: "biweekly" as const,
          title: t("w4.pay.biweekly"),
          copy: t("w4.pay.biweeklyHint"),
        },
        {
          value: "semimonthly" as const,
          title: t("w4.pay.semi"),
          copy: t("w4.pay.semiHint"),
        },
        {
          value: "monthly" as const,
          title: t("w4.pay.monthly"),
          copy: t("w4.pay.monthlyHint"),
        },
      ],
    [t]
  );

  const filingStatusOptions = useMemo(
    () =>
      [
        { value: "single" as const, title: t("w4.filing.single") },
        { value: "married-joint" as const, title: t("w4.filing.joint") },
        { value: "head" as const, title: t("w4.filing.head") },
      ],
    [t]
  );

  const resultTypeLabel =
    resultType === "refund"
      ? t("w4.refund")
      : resultType === "owed"
        ? t("w4.owed")
        : "n/a";

  const goalLabel = goalOptions.find((option) => option.value === goal)?.title || "n/a";

  const payFrequencyLabel =
    payFrequencyOptions.find((option) => option.value === payFrequency)?.title || "n/a";

  const filingStatusLabel =
    filingStatusOptions.find((option) => option.value === filingStatus)?.title || "—";

  const jobCountLabel =
    jobCount === "4+"
      ? t("w4.jobs.4")
      : jobCount === "1"
        ? t("w4.jobs.1")
        : t("w4.jobs.n", { n: jobCount });

  const go = (next: Step) => setStep(next);

  const whatsappUrl = `https://wa.me/13478737818?text=${encodeURIComponent(
    `${t("w4.wa.intro")}

${t("w4.wa.last")}: ${resultTypeLabel} ${amount ? currency(lastAmount) : ""}
${t("w4.wa.goal")}: ${goalLabel}
${t("w4.wa.pay")}: ${payFrequencyLabel}
${t("w4.wa.filing")}: ${filingStatusLabel}
${t("w4.wa.jobs")}: ${jobCountLabel}
${t("w4.wa.income")}: ${jobIncome ? currency(parseMoney(jobIncome)) : "n/a"}
${t("w4.wa.deps")}: ${t("w4.depsSummary", { total: dependents, under: under17 })}
${t("w4.wa.est")}: ${currency(estimates.nextRefund)}
${t("w4.wa.change")}: ${currency(Math.abs(estimates.paycheckChange))}

${t("w4.wa.help")}`
  )}`;

  return (
    <main className="w4-page">
      <header className="w4-topbar">
        <div className="container w4-topbar-inner">
          <Link href="/" className="w4-brand">
            <strong>PAULINO MULTISERVICES</strong>
            <span>{t("w4.brand")}</span>
          </Link>
          <div className="w4-topbar-actions">
            <LanguageToggle />
            <Link href="/" className="w4-close" aria-label={t("w4.close")}>
              <X size={22} />
            </Link>
          </div>
        </div>
      </header>

      <section className="w4-hero">
        <div className="container">
          <div className="eyebrow">{t("w4.eyebrow")}</div>
          <h1>
            {t("w4.title")}
            <span className="gold">{t("w4.titleAccent")}</span>
          </h1>
          <p>{t("w4.heroCopy")}</p>
        </div>
      </section>

      <section className="section w4-section">
        <div className="container w4-shell">
          {step === "intro" && (
            <div className="w4-card">
              <h2>{t("w4.how")}</h2>
              <div className="w4-steps">
                <div>
                  <CheckCircle2 size={20} />
                  <div>
                    <strong>{t("w4.s1.title")}</strong>
                    <p>{t("w4.s1.text")}</p>
                  </div>
                </div>
                <div>
                  <SlidersHorizontal size={20} />
                  <div>
                    <strong>{t("w4.s2.title")}</strong>
                    <p>{t("w4.s2.text")}</p>
                  </div>
                </div>
                <div>
                  <Download size={20} />
                  <div>
                    <strong>{t("w4.s3.title")}</strong>
                    <p>{t("w4.s3.text")}</p>
                  </div>
                </div>
              </div>
              <p className="w4-note">
                {t("w4.note")}{" "}
                <a
                  href="https://www.irs.gov/W4App"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("w4.irs")}
                </a>{" "}
                {t("w4.orTalk")}
              </p>
              <button className="btn btn-primary" type="button" onClick={() => go("resultType")}>
                {t("w4.start")}
                <ArrowRight size={17} />
              </button>
            </div>
          )}

          {step === "resultType" && (
            <div className="w4-card">
              <h2>{t("w4.resultTitle")}</h2>
              <p className="w4-lead">{t("w4.resultLead")}</p>
              <div className="w4-options">
                <button
                  type="button"
                  className={resultType === "refund" ? "is-active" : ""}
                  onClick={() => setResultType("refund")}
                >
                  <Calculator size={22} />
                  <strong>{t("w4.refund")}</strong>
                  <span>{t("w4.refundHint")}</span>
                </button>
                <button
                  type="button"
                  className={resultType === "owed" ? "is-active" : ""}
                  onClick={() => setResultType("owed")}
                >
                  <MessageCircle size={22} />
                  <strong>{t("w4.owed")}</strong>
                  <span>{t("w4.owedHint")}</span>
                </button>
              </div>
              <div className="w4-nav">
                <button className="btn btn-outline" type="button" onClick={() => go("intro")}>
                  <ArrowLeft size={17} /> {t("w4.back")}
                </button>
                <button
                  className="btn btn-primary"
                  type="button"
                  disabled={!resultType}
                  onClick={() => go("amount")}
                >
                  {t("w4.continue")} <ArrowRight size={17} />
                </button>
              </div>
            </div>
          )}

          {step === "amount" && (
            <div className="w4-card">
              <h2>
                {resultType === "owed" ? t("w4.amountOwed") : t("w4.amountRefund")}
              </h2>
              <label className="w4-field">
                <span>{t("w4.amount")}</span>
                <input
                  inputMode="decimal"
                  placeholder="3500"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </label>
              <div className="w4-nav">
                <button
                  className="btn btn-outline"
                  type="button"
                  onClick={() => go("resultType")}
                >
                  <ArrowLeft size={17} /> {t("w4.back")}
                </button>
                <button
                  className="btn btn-primary"
                  type="button"
                  disabled={!parseMoney(amount)}
                  onClick={() => {
                    setDesiredRefund(Math.max(500, Math.round(lastAmount || 3000)));
                    go("goal");
                  }}
                >
                  {t("w4.continue")} <ArrowRight size={17} />
                </button>
              </div>
            </div>
          )}

          {step === "goal" && (
            <div className="w4-card">
              <h2>{t("w4.goalTitle")}</h2>
              <div className="w4-options w4-options-stack">
                {goalOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    className={goal === option.value ? "is-active" : ""}
                    onClick={() => setGoal(option.value)}
                  >
                    <strong>{option.title}</strong>
                    <span>{option.copy}</span>
                  </button>
                ))}
              </div>
              <div className="w4-nav">
                <button className="btn btn-outline" type="button" onClick={() => go("amount")}>
                  <ArrowLeft size={17} /> {t("w4.back")}
                </button>
                <button
                  className="btn btn-primary"
                  type="button"
                  disabled={!goal}
                  onClick={() => go("payFrequency")}
                >
                  {t("w4.continue")} <ArrowRight size={17} />
                </button>
              </div>
            </div>
          )}

          {step === "payFrequency" && (
            <div className="w4-card">
              <h2>{t("w4.payTitle")}</h2>
              <div className="w4-options">
                {payFrequencyOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    className={payFrequency === option.value ? "is-active" : ""}
                    onClick={() => setPayFrequency(option.value)}
                  >
                    <strong>{option.title}</strong>
                    <span>{option.copy}</span>
                  </button>
                ))}
              </div>
              <div className="w4-nav">
                <button className="btn btn-outline" type="button" onClick={() => go("goal")}>
                  <ArrowLeft size={17} /> {t("w4.back")}
                </button>
                <button
                  className="btn btn-primary"
                  type="button"
                  disabled={!payFrequency}
                  onClick={() => go(goal === "same" || goal === "zero" ? "filingStatus" : "adjust")}
                >
                  {t("w4.continue")} <ArrowRight size={17} />
                </button>
              </div>
            </div>
          )}

          {step === "adjust" && (
            <div className="w4-card">
              <h2>{t("w4.adjustTitle")}</h2>
              <p className="w4-lead">{t("w4.adjustLead")}</p>
              <label className="w4-field">
                <span>
                  {goal === "bigger-paycheck" ? t("w4.targetRefundSize") : t("w4.targetRefund")}:{" "}
                  {currency(desiredRefund)}
                </span>
                <input
                  type="range"
                  min={0}
                  max={Math.max(8000, lastAmount * 2 || 8000)}
                  step={50}
                  value={desiredRefund}
                  onChange={(e) => setDesiredRefund(Number(e.target.value))}
                />
              </label>
              <div className="w4-estimate">
                <div>
                  <span>{t("w4.paycheckChange")}</span>
                  <strong>
                    {estimates.paycheckChange >= 0 ? "+" : "−"}
                    {currency(Math.abs(estimates.paycheckChange))}
                  </strong>
                </div>
                <div>
                  <span>{t("w4.nextRefund")}</span>
                  <strong>{currency(estimates.nextRefund)}</strong>
                </div>
              </div>
              <div className="w4-nav">
                <button
                  className="btn btn-outline"
                  type="button"
                  onClick={() => go("payFrequency")}
                >
                  <ArrowLeft size={17} /> {t("w4.back")}
                </button>
                <button
                  className="btn btn-primary"
                  type="button"
                  onClick={() => go("filingStatus")}
                >
                  {t("w4.continue")} <ArrowRight size={17} />
                </button>
              </div>
            </div>
          )}

          {step === "filingStatus" && (
            <div className="w4-card">
              <h2>{t("w4.filingTitle")}</h2>
              <p className="w4-lead">{t("w4.filingLead")}</p>
              <div className="w4-options w4-options-stack">
                {filingStatusOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    className={filingStatus === option.value ? "is-active" : ""}
                    onClick={() => setFilingStatus(option.value)}
                  >
                    <strong>{option.title}</strong>
                  </button>
                ))}
              </div>
              <div className="w4-nav">
                <button
                  className="btn btn-outline"
                  type="button"
                  onClick={() =>
                    go(goal === "same" || goal === "zero" ? "payFrequency" : "adjust")
                  }
                >
                  <ArrowLeft size={17} /> {t("w4.back")}
                </button>
                <button
                  className="btn btn-primary"
                  type="button"
                  disabled={!filingStatus}
                  onClick={() => go("jobs")}
                >
                  {t("w4.continue")} <ArrowRight size={17} />
                </button>
              </div>
            </div>
          )}

          {step === "jobs" && (
            <div className="w4-card">
              <h2>{t("w4.jobsTitle")}</h2>
              <div className="w4-options">
                {["1", "2", "3", "4+"].map((count) => (
                  <button
                    key={count}
                    type="button"
                    className={jobCount === count ? "is-active" : ""}
                    onClick={() => setJobCount(count)}
                  >
                    <strong>
                      {count === "4+"
                        ? t("w4.jobs.4")
                        : count === "1"
                          ? t("w4.jobs.1")
                          : t("w4.jobs.n", { n: count })}
                    </strong>
                  </button>
                ))}
              </div>
              {jobCount === "4+" ? (
                <p className="w4-note">
                  {t("w4.jobs.4note")}{" "}
                  <a
                    href="https://www.irs.gov/W4App"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("w4.irs")}
                  </a>{" "}
                  {t("w4.jobs.4or")}
                </p>
              ) : (
                <label className="w4-field">
                  <span>{t("w4.income")}</span>
                  <input
                    inputMode="decimal"
                    placeholder="65000"
                    value={jobIncome}
                    onChange={(e) => setJobIncome(e.target.value)}
                  />
                </label>
              )}
              <div className="w4-nav">
                <button
                  className="btn btn-outline"
                  type="button"
                  onClick={() => go("filingStatus")}
                >
                  <ArrowLeft size={17} /> {t("w4.back")}
                </button>
                <button
                  className="btn btn-primary"
                  type="button"
                  disabled={jobCount !== "4+" && !parseMoney(jobIncome)}
                  onClick={() => go(jobCount === "4+" ? "summary" : "dependents")}
                >
                  {t("w4.continue")} <ArrowRight size={17} />
                </button>
              </div>
            </div>
          )}

          {step === "dependents" && (
            <div className="w4-card">
              <h2>{t("w4.depsTitle")}</h2>
              <div className="w4-grid-2">
                <label className="w4-field">
                  <span>{t("w4.depsTotal")}</span>
                  <select
                    value={dependents}
                    onChange={(e) => setDependents(e.target.value)}
                  >
                    {["0", "1", "2", "3", "4", "5", "6", "7+"].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="w4-field">
                  <span>{t("w4.depsUnder")}</span>
                  <select value={under17} onChange={(e) => setUnder17(e.target.value)}>
                    {["0", "1", "2", "3", "4", "5", "6", "7+"].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="w4-nav">
                <button className="btn btn-outline" type="button" onClick={() => go("jobs")}>
                  <ArrowLeft size={17} /> {t("w4.back")}
                </button>
                <button
                  className="btn btn-primary"
                  type="button"
                  onClick={() => go("other")}
                >
                  {t("w4.continue")} <ArrowRight size={17} />
                </button>
              </div>
            </div>
          )}

          {step === "other" && (
            <div className="w4-card">
              <h2>{t("w4.otherTitle")}</h2>
              <p className="w4-lead">{t("w4.otherLead")}</p>
              <div className="w4-options">
                <button
                  type="button"
                  className={hasOtherIncome === "yes" ? "is-active" : ""}
                  onClick={() => setHasOtherIncome("yes")}
                >
                  <strong>{t("w4.yes")}</strong>
                </button>
                <button
                  type="button"
                  className={hasOtherIncome === "no" ? "is-active" : ""}
                  onClick={() => {
                    setHasOtherIncome("no");
                    setOtherIncome("");
                  }}
                >
                  <strong>{t("w4.no")}</strong>
                </button>
              </div>
              {hasOtherIncome === "yes" && (
                <label className="w4-field">
                  <span>{t("w4.otherAmount")}</span>
                  <input
                    inputMode="decimal"
                    placeholder="2000"
                    value={otherIncome}
                    onChange={(e) => setOtherIncome(e.target.value)}
                  />
                </label>
              )}
              <div className="w4-nav">
                <button
                  className="btn btn-outline"
                  type="button"
                  onClick={() => go("dependents")}
                >
                  <ArrowLeft size={17} /> {t("w4.back")}
                </button>
                <button
                  className="btn btn-primary"
                  type="button"
                  disabled={!hasOtherIncome || (hasOtherIncome === "yes" && !parseMoney(otherIncome))}
                  onClick={() => go("summary")}
                >
                  {t("w4.seeEstimate")} <ArrowRight size={17} />
                </button>
              </div>
            </div>
          )}

          {step === "summary" && (
            <div className="w4-card">
              <h2>{t("w4.summaryTitle")}</h2>
              <div className="w4-summary">
                <div>
                  <span>{t("w4.lastYear")}</span>
                  <strong>
                    {resultType === "owed" ? t("w4.owedLabel") : t("w4.refundLabel")}
                    {currency(lastAmount)}
                  </strong>
                </div>
                <div>
                  <span>{t("w4.estNext")}</span>
                  <strong>{currency(estimates.nextRefund)}</strong>
                </div>
                <div>
                  <span>{t("w4.paycheckApprox")}</span>
                  <strong>
                    {estimates.paycheckChange >= 0 ? "+" : "−"}
                    {currency(Math.abs(estimates.paycheckChange))} {t("w4.perPeriod")}
                  </strong>
                </div>
                <div>
                  <span>{t("w4.filingStatus")}</span>
                  <strong>{filingStatusLabel}</strong>
                </div>
                <div>
                  <span>{t("w4.jobsIncome")}</span>
                  <strong>
                    {jobCount}
                    {jobIncome ? ` · ${currency(parseMoney(jobIncome))}` : ""}
                  </strong>
                </div>
                <div>
                  <span>{t("w4.dependents")}</span>
                  <strong>
                    {t("w4.depsSummary", { total: dependents, under: under17 })}
                  </strong>
                </div>
              </div>

              <div className="w4-actions-final">
                <h3>{t("w4.nextSteps")}</h3>
                <ol>
                  <li>{t("w4.step1")}</li>
                  <li>{t("w4.step2")}</li>
                  <li>{t("w4.step3")}</li>
                </ol>
                <div className="w4-final-btns">
                  <a
                    className="btn btn-outline"
                    href="https://www.irs.gov/forms-pubs/about-form-w-4"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("w4.irsForm")}
                    <Download size={17} />
                  </a>
                  <a
                    className="btn btn-primary"
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("w4.review")}
                    <ArrowRight size={17} />
                  </a>
                </div>
              </div>

              <p className="w4-note">{t("w4.disclaimer")}</p>

              <div className="w4-nav">
                <button
                  className="btn btn-outline"
                  type="button"
                  onClick={() => go(jobCount === "4+" ? "jobs" : "other")}
                >
                  <ArrowLeft size={17} /> {t("w4.back")}
                </button>
                <button
                  className="btn btn-primary"
                  type="button"
                  onClick={() => {
                    setStep("intro");
                    setResultType("");
                    setAmount("");
                    setGoal("");
                    setPayFrequency("");
                    setFilingStatus("");
                    setJobCount("1");
                    setJobIncome("");
                    setDependents("0");
                    setUnder17("0");
                    setHasOtherIncome("");
                    setOtherIncome("");
                  }}
                >
                  {t("w4.startOver")}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
