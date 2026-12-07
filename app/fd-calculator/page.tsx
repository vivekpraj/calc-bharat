import type { Metadata } from "next";
import FDCalculatorClient from "./FDCalculatorClient";
import JsonLd from "@/components/JsonLd";
import FAQSection from "@/components/FAQSection";

const faqs = [
  { q: "What is the current FD interest rate in India in 2026?", a: "FD interest rates in 2026 range from 6.5%–7.5% p.a. for regular citizens and 7%–8% for senior citizens at major banks. Small finance banks offer up to 9%. SBI offers around 6.5–7%, HDFC Bank 7–7.4%, and ICICI Bank 6.7–7.25% depending on tenure." },
  { q: "Is FD interest taxable in India?", a: "Yes. FD interest is fully taxable as 'Income from Other Sources' at your applicable income tax slab rate. TDS is deducted at 10% if interest exceeds ₹50,000 per year (₹1,00,000 for senior citizens) — limits raised in Budget 2025 effective April 2025. Submit Form 15G/15H to avoid TDS if your total income is below the taxable limit." },
  { q: "What is the difference between FD and RD?", a: "FD (Fixed Deposit): You invest a lump sum once and earn interest for the chosen tenure. RD (Recurring Deposit): You invest a fixed amount every month and earn interest. FD is better if you have a large sum to invest. RD is better for those who want to save regularly from monthly income." },
  { q: "What is TDS on FD and how to avoid it?", a: "TDS is deducted at 10% on FD interest exceeding ₹50,000/year (₹1,00,000 for senior citizens) — limits revised from April 2025 under Budget 2025. To avoid TDS, submit Form 15G (for non-senior citizens) or Form 15H (for senior citizens) to your bank at the start of the financial year if your total income is below the taxable limit." },
  { q: "What happens to FD on premature withdrawal?", a: "On premature FD withdrawal, banks apply a penalty of 0.5%–1% on the applicable interest rate. You receive the interest rate for the actual period held minus the penalty. Some banks offer penalty-free premature withdrawal for specific FD schemes." },
];

export const metadata: Metadata = {
  title: "FD Calculator India 2026 — Fixed Deposit & RD Maturity Amount",
  description: "Free FD and RD calculator India 2026. Calculate Fixed Deposit and Recurring Deposit maturity with quarterly/monthly compounding and TDS deduction.",
  alternates: { canonical: "https://www.paisabatao.in/fd-calculator" },
  openGraph: {
    url: "https://www.paisabatao.in/fd-calculator",
    type: "website",
    locale: "en_IN",
    siteName: "PaisaBatao",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "FD & RD Calculator India",
  url: "https://www.paisabatao.in/fd-calculator",
  description: "Free Fixed Deposit and Recurring Deposit calculator. Calculate maturity amount with compounding options and TDS deduction.",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  creator: { "@type": "Organization", name: "PaisaBatao", url: "https://www.paisabatao.in" },
};

export default function FDCalculatorPage() {
  return (
    <>
      <JsonLd data={schema} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-0">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">FD / RD Calculator</h1>
        <p className="text-gray-500 text-sm mb-0">Calculate maturity amount for Fixed Deposits and Recurring Deposits.</p>
      </div>
      <FDCalculatorClient showH1={false} />

      {/* Body content — improves thin-content signal for Google */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">How FD Interest is Calculated</h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            Fixed Deposit interest is calculated using the compound interest formula: <strong>A = P × (1 + r/n)^(n×t)</strong>, where P is the principal, r is the annual interest rate, n is the compounding frequency per year, and t is the tenure in years. Banks in India typically compound quarterly (n = 4).
          </p>
          <p className="text-gray-700 leading-relaxed">
            For quarterly compounding on ₹1 lakh at 7% for 1 year: A = 1,00,000 × (1 + 0.07/4)^4 = ₹1,07,186. The effective annual yield is 7.19% — higher than the nominal 7% because of compounding.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">Worked Example — ₹5 Lakh FD for 3 Years</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Principal: ₹5,00,000 | Rate: 7.25% p.a. | Compounding: Quarterly | Tenure: 3 years
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm text-gray-700">
              <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3 text-left">Year</th>
                  <th className="px-4 py-3 text-right">Opening Balance</th>
                  <th className="px-4 py-3 text-right">Interest Earned</th>
                  <th className="px-4 py-3 text-right">Closing Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  [1, "₹5,00,000", "₹37,275", "₹5,37,275"],
                  [2, "₹5,37,275", "₹40,054", "₹5,77,329"],
                  [3, "₹5,77,329", "₹43,039", "₹6,20,368"],
                ].map(([yr, open, int, close]) => (
                  <tr key={yr} className="hover:bg-gray-50">
                    <td className="px-4 py-3">{yr}</td>
                    <td className="px-4 py-3 text-right">{open}</td>
                    <td className="px-4 py-3 text-right">{int}</td>
                    <td className="px-4 py-3 text-right font-medium">{close}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">Total interest: ₹1,20,368 | Maturity amount: ₹6,20,368. TDS of 10% applies if annual interest exceeds ₹50,000 (₹1,00,000 for senior citizens).</p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">FD Interest Rates — Major Banks (2026)</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm text-gray-700">
              <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3 text-left">Bank</th>
                  <th className="px-4 py-3 text-right">1 Year</th>
                  <th className="px-4 py-3 text-right">3 Years</th>
                  <th className="px-4 py-3 text-right">Senior Citizen (+)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  ["SBI", "6.80%", "6.75%", "+0.50%"],
                  ["HDFC Bank", "7.00%", "7.25%", "+0.25% – 0.50%"],
                  ["ICICI Bank", "6.90%", "7.00%", "+0.25% – 0.50%"],
                  ["Axis Bank", "7.10%", "7.10%", "+0.25%"],
                  ["Small Finance Banks", "Up to 8.50%", "Up to 9.00%", "+0.25% – 0.50%"],
                ].map(([bank, yr1, yr3, sc]) => (
                  <tr key={bank} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{bank}</td>
                    <td className="px-4 py-3 text-right">{yr1}</td>
                    <td className="px-4 py-3 text-right">{yr3}</td>
                    <td className="px-4 py-3 text-right">{sc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">Indicative rates as of April 2026. Verify directly with the bank before investing.</p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">FD vs RD — Which is Right for You?</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm text-gray-700">
              <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3 text-left">Feature</th>
                  <th className="px-4 py-3 text-center">Fixed Deposit (FD)</th>
                  <th className="px-4 py-3 text-center">Recurring Deposit (RD)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  ["Investment type", "One-time lump sum", "Monthly instalments"],
                  ["Minimum amount", "₹1,000 (most banks)", "₹100/month (some banks)"],
                  ["Interest rate", "6.5–9% p.a.", "Slightly lower than FD"],
                  ["Tenure", "7 days to 10 years", "6 months to 10 years"],
                  ["Best for", "Lump sum available", "Regular monthly savers"],
                  ["Premature exit", "Allowed with penalty", "Allowed with penalty"],
                ].map(([feature, fd, rd]) => (
                  <tr key={feature} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{feature}</td>
                    <td className="px-4 py-3 text-center">{fd}</td>
                    <td className="px-4 py-3 text-center">{rd}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">Tips to Maximise FD Returns</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li><strong>FD laddering:</strong> Split your corpus into multiple FDs with staggered maturities (1, 2, 3 years) to avoid reinvestment rate risk and maintain liquidity.</li>
            <li><strong>Senior citizen rates:</strong> If you are 60+, always ask for the senior citizen rate — typically 0.25–0.50% higher.</li>
            <li><strong>Tax-saver FDs:</strong> 5-year FDs qualify for ₹1.5 lakh deduction under Section 80C, but cannot be prematurely withdrawn.</li>
            <li><strong>DICGC insurance:</strong> Bank deposits up to ₹5 lakh (principal + interest combined) are insured per depositor per bank by DICGC.</li>
            <li><strong>Form 15G/15H:</strong> Submit at the start of the financial year to avoid TDS if your annual income is below the taxable threshold.</li>
          </ul>
          <p className="text-xs text-gray-500 mt-3">Source: RBI, DICGC, Income Tax Act 1961. Data current as of April 2026.</p>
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
