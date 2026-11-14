import type { Metadata } from "next";
import PPFCalculatorClient from "./PPFCalculatorClient";
import JsonLd from "@/components/JsonLd";
import FAQSection from "@/components/FAQSection";

const faqs = [
  { q: "What is the current PPF interest rate in 2026?", a: "The current PPF interest rate is 7.1% per annum, compounded annually. The rate is set by the Government of India and reviewed quarterly. It has remained at 7.1% since April 2020." },
  { q: "What is the maximum amount I can invest in PPF per year?", a: "You can invest a minimum of ₹500 and a maximum of ₹1,50,000 per financial year in PPF. Investments above ₹1.5 lakh do not earn interest and are not eligible for tax deduction under Section 80C." },
  { q: "Can I withdraw from PPF before 15 years?", a: "Partial withdrawals are allowed from the 7th financial year onwards (up to 50% of the balance at the end of the 4th year or the immediately preceding year, whichever is lower). Premature full closure is allowed after 5 years only for medical emergencies or higher education." },
  { q: "Is PPF interest taxable in India?", a: "No. PPF enjoys EEE (Exempt-Exempt-Exempt) tax status — the investment qualifies for deduction under Section 80C, the interest earned is completely tax-free, and the maturity amount is also tax-free." },
  { q: "Can I extend my PPF account beyond 15 years?", a: "Yes. After maturity (15 years), you can extend the account in blocks of 5 years, with or without making fresh contributions. If you extend with contributions, you can still withdraw up to 60% of the opening balance of each 5-year block." },
];

export const metadata: Metadata = {
  title: "PPF Calculator 2026-27 — Maturity Amount at 7.1% Interest",
  description: "Free PPF calculator FY 2026-27. Calculate PPF maturity amount, total interest earned and year-by-year breakdown at 7.1% p.a. Plan your 15-year investment.",
  alternates: { canonical: "https://www.paisabatao.in/ppf-calculator" },
  openGraph: { url: "https://www.paisabatao.in/ppf-calculator", type: "website", locale: "en_IN", siteName: "PaisaBatao" },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "PPF Calculator 2026-27",
  url: "https://www.paisabatao.in/ppf-calculator",
  description: "Free PPF calculator. Calculate PPF maturity amount and interest at 7.1% p.a. with year-by-year breakdown.",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  creator: { "@type": "Organization", name: "PaisaBatao", url: "https://www.paisabatao.in" },
};

export default function PPFCalculatorPage() {
  return (
    <>
      <JsonLd data={schema} />
      <PPFCalculatorClient />

      {/* Body content — improves thin-content signal for Google */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">How PPF Interest is Calculated</h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            PPF uses annual compounding. The formula is: <strong>A = P × [(1 + r)^n – 1] / r × (1 + r)</strong>, where P is the yearly deposit, r is the annual interest rate (7.1% = 0.071) and n is the number of years. Because you invest every year and the balance compounds, your wealth grows far faster than a simple fixed deposit.
          </p>
          <p className="text-gray-700 leading-relaxed">
            PPF interest is credited on the <strong>minimum balance between the 5th and the last day of each calendar month</strong>. To earn the maximum interest in any given month, deposit before the 5th.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">Worked Example — ₹1.5 Lakh/Year for 15 Years</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Invest the full ₹1,50,000 per year (maximum allowed) at 7.1% for 15 years:
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm text-gray-700">
              <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3 text-left">Year</th>
                  <th className="px-4 py-3 text-right">Annual Deposit</th>
                  <th className="px-4 py-3 text-right">Interest Earned</th>
                  <th className="px-4 py-3 text-right">Closing Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  [1, "₹1,50,000", "₹10,650", "₹1,60,650"],
                  [5, "₹1,50,000", "₹61,500", "₹9,02,975"],
                  [10, "₹1,50,000", "₹1,15,900", "₹21,27,448"],
                  [15, "₹1,50,000", "₹1,91,250", "₹40,68,209"],
                ].map(([yr, dep, int, bal]) => (
                  <tr key={yr} className="hover:bg-gray-50">
                    <td className="px-4 py-3">{yr}</td>
                    <td className="px-4 py-3 text-right">{dep}</td>
                    <td className="px-4 py-3 text-right">{int}</td>
                    <td className="px-4 py-3 text-right font-medium">{bal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">Approximate values at 7.1% p.a. compounded annually. Actual balance depends on deposit timing.</p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">PPF Interest Rate History</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm text-gray-700">
              <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3 text-left">Period</th>
                  <th className="px-4 py-3 text-right">Interest Rate (p.a.)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  ["Apr 2020 – Present", "7.10%"],
                  ["Jul 2019 – Mar 2020", "7.90%"],
                  ["Apr 2019 – Jun 2019", "8.00%"],
                  ["Oct 2018 – Mar 2019", "8.00%"],
                  ["Apr 2017 – Sep 2018", "7.60% – 7.80%"],
                ].map(([period, rate]) => (
                  <tr key={period} className="hover:bg-gray-50">
                    <td className="px-4 py-3">{period}</td>
                    <td className="px-4 py-3 text-right font-medium">{rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">PPF vs Other 80C Investments</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm text-gray-700">
              <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3 text-left">Feature</th>
                  <th className="px-4 py-3 text-center">PPF</th>
                  <th className="px-4 py-3 text-center">ELSS</th>
                  <th className="px-4 py-3 text-center">NPS Tier I</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  ["Return", "7.1% (guaranteed)", "12–15% (market)", "9–11% (market)"],
                  ["Lock-in", "15 years", "3 years", "Till retirement"],
                  ["Tax on maturity", "Fully exempt (EEE)", "12.5% LTCG on gains above ₹1.25L/year", "Partial taxable"],
                  ["Risk", "Zero", "Moderate–High", "Low–Moderate"],
                  ["Best for", "Safe long-term saving", "Wealth creation", "Retirement corpus"],
                ].map(([feature, ppf, elss, nps]) => (
                  <tr key={feature} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{feature}</td>
                    <td className="px-4 py-3 text-center">{ppf}</td>
                    <td className="px-4 py-3 text-center">{elss}</td>
                    <td className="px-4 py-3 text-center">{nps}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">Key PPF Rules to Know</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Minimum deposit per year: ₹500 — missing even one year makes the account dormant (₹50 penalty to revive).</li>
            <li>Maximum deposit per year: ₹1,50,000 across all PPF accounts (self + minor child combined).</li>
            <li>Partial withdrawal allowed from Year 7 onwards (up to 50% of balance at end of Year 4).</li>
            <li>Loan against PPF available from Year 3 to Year 6 — up to 25% of balance.</li>
            <li>Extension after 15 years: 5-year blocks, with or without fresh deposits.</li>
          </ul>
          <p className="text-xs text-gray-500 mt-3">Source: National Savings Institute, Ministry of Finance. Rates current as of April 2026.</p>
        </div>
      </section>

      <FAQSection faqs={faqs} />
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
        <h2 className="text-base font-semibold text-gray-700 mb-3">Related Guide</h2>
        <div className="flex flex-wrap gap-3">
          <a href="/blog/ppf-vs-elss" className="px-4 py-2 text-sm font-medium text-brand-600 bg-brand-50 hover:bg-brand-100 rounded-lg transition-colors">PPF vs ELSS — Which 80C Investment is Right for You?</a>
        </div>
      </section>
    </>
  );
}
