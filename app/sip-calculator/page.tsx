import type { Metadata } from "next";
import { Suspense } from "react";
import SIPCalculatorClient from "./SIPCalculatorClient";
import JsonLd from "@/components/JsonLd";
import FAQSection from "@/components/FAQSection";

const faqs = [
  { q: "What is SIP?", a: "SIP (Systematic Investment Plan) is a method of investing a fixed amount regularly (monthly/quarterly) in a mutual fund. Each instalment buys units at the current NAV. It builds wealth over time through rupee cost averaging and the power of compounding — you buy more units when markets are low and fewer when high." },
  { q: "What is rupee cost averaging in SIP?", a: "Rupee cost averaging is SIP's key advantage. When the NAV (unit price) is low, your fixed monthly amount buys more units. When NAV is high, you buy fewer units. Over time, your average cost per unit is lower than the average market price — reducing the impact of market volatility and removing the need to 'time' the market." },
  { q: "What return rate should I assume for SIP calculation?", a: "For equity mutual funds, a 10–12% annual return is commonly used for long-term projections (10+ years). For debt funds, 6–7% is typical. For hybrid funds, 8–9%. These are estimates — actual returns vary based on market conditions and fund performance." },
  { q: "What is a Step-Up SIP?", a: "A Step-Up (or Top-Up) SIP allows you to increase your monthly investment amount by a fixed percentage or amount each year. For example, starting with ₹5,000/month and increasing by 10% annually. This significantly increases your final corpus as your income grows over time." },
  { q: "Is SIP better than lump sum investment?", a: "SIP is better for salaried individuals with regular income as it averages out market volatility (rupee cost averaging). Lump sum is better when markets are low, as the entire amount benefits from market recovery. For most retail investors, SIP is recommended due to its discipline and risk management." },
  { q: "What is the minimum SIP amount in India?", a: "Most mutual funds allow SIPs starting from ₹500 per month. Some funds (especially ELSS for tax saving) allow as low as ₹100/month. There is no maximum limit. You can start multiple SIPs in different funds simultaneously." },
];

export const metadata: Metadata = {
  title: "SIP Calculator India 2026 — Monthly SIP Returns & Future Value",
  description: "Free SIP calculator India 2026. Calculate future value of monthly SIP investments with step-up option. See total wealth growth, returns and corpus at maturity.",
  alternates: { canonical: "https://www.paisabatao.in/sip-calculator" },
  openGraph: {
    url: "https://www.paisabatao.in/sip-calculator",
    type: "website",
    locale: "en_IN",
    siteName: "PaisaBatao",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "SIP Calculator India",
  url: "https://www.paisabatao.in/sip-calculator",
  description: "Free SIP calculator. Calculate future value of SIP investments with step-up option and wealth growth visualization.",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  creator: { "@type": "Organization", name: "PaisaBatao", url: "https://www.paisabatao.in" },
};

export default function SIPCalculatorPage() {
  return (
    <>
      <JsonLd data={schema} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-0">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">SIP Calculator</h1>
        <p className="text-gray-500 text-sm mb-0">Calculate future value of your SIP investments and visualize wealth growth.</p>
      </div>
      <Suspense fallback={<div className="animate-pulse h-96 bg-gray-100 rounded-xl" />}>
        <SIPCalculatorClient showH1={false} />
      </Suspense>
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">How SIP Returns Are Calculated — Formula &amp; Example</h2>

        <h3 className="text-lg font-semibold text-gray-800 mb-2">SIP Future Value Formula</h3>
        <p className="text-gray-700 leading-relaxed mb-3">
          A SIP grows through <strong>compound interest applied to each monthly instalment</strong>. The standard future value formula is:
        </p>
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-4 font-mono text-sm">
          <p>FV = P × [((1 + r)^n − 1) ÷ r] × (1 + r)</p>
          <p className="mt-2 font-sans text-gray-600 text-xs">Where: P = monthly investment, r = monthly rate (annual rate ÷ 12 ÷ 100), n = number of months</p>
        </div>
        <p className="text-gray-700 leading-relaxed mb-5">
          Each month&apos;s instalment earns compound interest for the remaining tenure. The first instalment earns interest for the full period; the last earns it for just one month — this is what creates the characteristic wealth-compounding curve over time.
        </p>

        <h3 className="text-lg font-semibold text-gray-800 mb-2">Worked Example — ₹5,000/month × 10 Years at 12%</h3>
        <p className="text-gray-700 leading-relaxed mb-3">
          Monthly investment: <strong>₹5,000</strong> | Annual return: <strong>12%</strong> | Tenure: <strong>10 years (120 months)</strong>
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1 mb-3">
          <li>Total amount invested = ₹5,000 × 120 = <strong>₹6,00,000</strong></li>
          <li>Estimated corpus at maturity ≈ <strong>₹11.6 lakh</strong></li>
          <li>Estimated returns (wealth gained) ≈ <strong>₹5.6 lakh</strong> (~93% gain on invested capital)</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-5">
          Extend the same SIP to 20 years and the corpus jumps to approximately <strong>₹49.9 lakh</strong> — nearly 4× more corpus for 2× the investment period. This is the power of compounding: time matters far more than the amount.
        </p>

        <h3 className="text-lg font-semibold text-gray-800 mb-3">Realistic Return Expectations by Fund Type</h3>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-brand-50 text-brand-800">
                <th className="text-left px-4 py-2 border border-gray-200 rounded-tl-lg">Fund Type</th>
                <th className="text-left px-4 py-2 border border-gray-200">Expected Return (p.a.)</th>
                <th className="text-left px-4 py-2 border border-gray-200 rounded-tr-lg">Risk Level</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              <tr className="bg-white">
                <td className="px-4 py-2 border border-gray-200">Large-cap Equity</td>
                <td className="px-4 py-2 border border-gray-200">10–12%</td>
                <td className="px-4 py-2 border border-gray-200">Moderate–High</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-2 border border-gray-200">Mid/Small-cap Equity</td>
                <td className="px-4 py-2 border border-gray-200">12–15%</td>
                <td className="px-4 py-2 border border-gray-200">High</td>
              </tr>
              <tr className="bg-white">
                <td className="px-4 py-2 border border-gray-200">Hybrid / Balanced</td>
                <td className="px-4 py-2 border border-gray-200">8–10%</td>
                <td className="px-4 py-2 border border-gray-200">Moderate</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-2 border border-gray-200">Debt / Liquid</td>
                <td className="px-4 py-2 border border-gray-200">6–7%</td>
                <td className="px-4 py-2 border border-gray-200">Low</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="text-lg font-semibold text-gray-800 mb-2">Step-Up SIP: Grow Your Investment as Your Income Grows</h3>
        <p className="text-gray-700 leading-relaxed mb-3">
          A <strong>Step-Up SIP</strong> (also called Top-Up SIP) increases your monthly contribution by a fixed percentage each year. For example, starting at ₹5,000/month and stepping up 10% annually:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1 mb-3">
          <li>Regular SIP (₹5,000/month, 12%, 10 years) ≈ <strong>₹11.6 lakh</strong></li>
          <li>Step-Up SIP (+10%/year, same rate &amp; period) ≈ <strong>₹17.1 lakh</strong> — 47% more corpus</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-3">
          The step-up amount aligns naturally with salary hikes, making it one of the most effective wealth-building strategies for salaried investors.
        </p>
        <p className="text-xs text-gray-500">
          Return estimates are based on AMFI historical data for Indian mutual funds. Past returns do not guarantee future performance. Consult a SEBI-registered advisor before investing.
        </p>
      </section>
      <FAQSection faqs={faqs} />
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
        <h2 className="text-base font-semibold text-gray-700 mb-3">Related Guide</h2>
        <div className="flex flex-wrap gap-3">
          <a href="/blog/sip-vs-lumpsum" className="px-4 py-2 text-sm font-medium text-brand-600 bg-brand-50 hover:bg-brand-100 rounded-lg transition-colors">SIP vs Lump Sum — Which Investment Strategy Wins?</a>
        </div>
      </section>
    </>
  );
}
