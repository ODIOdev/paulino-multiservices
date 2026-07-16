import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "W-4 Calculator | Paulino Multiservices LLC",
  description:
    "Estimate paycheck and refund tradeoffs with our educational Form W-4 calculator.",
};

export default function W4Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
