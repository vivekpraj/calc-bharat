import type { Metadata } from "next";
import { Suspense } from "react";
import EMICalculatorClient from "./EMICalculatorClient";
import JsonLd from "@/components/JsonLd";
import FAQSection from "@/components/FAQSection";

const faqs = [
  { q: "What is EMI?", a: "EMI (Equated Monthly Instalment) is the fixed monthly amount you pay to repay a loan. Each EMI has two parts: interest on the outstanding principal, and a portion of the principal itself. Early EMIs are mostly interest; later EMIs are mostly principal." },
  { q: "How is EMI calculated?", a: "EMI = [P × R × (1+R)^N] / [(1+R)^N – 1], where P = Principal loan amount, R = Monthly interest rate (Annual rate ÷ 12 ÷ 100), N = Loan tenure in months. For example, ₹10 lakh loan at 8.5% for 20 years = EMI of approximately ₹8,678." },
  { q: "Does prepayment reduce EMI or tenure?", a: "Most banks by default reduce the loan tenure on prepayment, which saves more interest. However, you can request to reduce the EMI instead. Reducing tenure is financially better as you pay less total interest." },
  { q: "What is the maximum loan tenure in India?", a: "Home loans: up to 30 years. Car loans: up to 7 years. Personal loans: up to 5–7 years. Education loans: up to 15 years. The maximum tenure depends on your age, income, and bank policy." },
  { q: "How can I reduce my loan EMI?", a: "You can reduce EMI by: (1) Negotiating a lower interest rate, (2) Increasing the loan tenure, (3) Making a larger down payment to reduce the principal, (4) Opting for a balance transfer to a lender with lower rates, (5) Making partial prepayments to reduce the outstanding principal." },
  { q: "What happens if I miss an EMI payment?", a: "Missing an EMI results in a late payment penalty (usually 1–2% of the overdue amount), a negative impact on your CIBIL/credit score, and accumulation of interest on the unpaid amount. Multiple missed EMIs can lead to the loan being classified as NPA (Non-Performing Asset)." },
];

export const metadata: Metadata = {
  title: "EMI Calculator India 2026 — Home, Car & Personal Loan EMI",
  description: "Free EMI calculator India 2026. Calculate monthly EMI for Home Loan, Car Loan, Personal & Education Loan. Instant amortization schedule with total interest breakdown.",
  alternates: { canonical: "https://www.paisabatao.in/emi-calculator" },
  openGraph: {
    url: "https://www.paisabatao.in/emi-calculator",
    type: "website",
    locale: "en_IN",
    siteName: "PaisaBatao",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "EMI Calculator India",
  url: "https://www.paisabatao.in/emi-calculator",
  description: "Free EMI calculator for Home, Car, Personal and Education loans in India. Instant monthly EMI with amortization schedule.",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  creator: { "@type": "Organization", name: "PaisaBatao", url: "https://www.paisabatao.in" },
};

export default function EMICalculatorPage() {
  return (
    <>
      <JsonLd data={schema} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-0">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">EMI Calculator</h1>
        <p className="text-gray-500 text-sm mb-6">Calculate monthly EMI for Home, Car, Personal &amp; Education loans.</p>
      </div>
      <Suspense fallback={<div className="h-[560px] animate-pulse bg-gray-100 rounded-xl mx-4 sm:mx-6" />}>
        <EMICalculatorClient showH1={false} />
      </Suspense>
      {/* Loan-specific calculator links — static HTML for Googlebot crawl path */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
        <h2 className="text-base font-semibold text-gray-700 mb-3">Loan-Specific EMI Calculators</h2>
        <div className="flex flex-wrap gap-3">
          <a href="/home-loan-emi-calculator" className="px-4 py-2 text-sm font-medium text-brand-600 bg-brand-50 hover:bg-brand-100 rounded-lg transition-colors">Home Loan EMI Calculator</a>
          <a href="/car-loan-emi-calculator" className="px-4 py-2 text-sm font-medium text-brand-600 bg-brand-50 hover:bg-brand-100 rounded-lg transition-colors">Car Loan EMI Calculator</a>
          <a href="/personal-loan-emi-calculator" className="px-4 py-2 text-sm font-medium text-brand-600 bg-brand-50 hover:bg-brand-100 rounded-lg transition-colors">Personal Loan EMI Calculator</a>
          <a href="/education-loan-emi-calculator" className="px-4 py-2 text-sm font-medium text-brand-600 bg-brand-50 hover:bg-brand-100 rounded-lg transition-colors">Education Loan EMI Calculator</a>
        </div>
      </section>
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-6">
        <h2 className="text-base font-semibold text-gray-700 mb-3">Related Guide</h2>
        <div className="flex flex-wrap gap-3">
          <a href="/blog/home-loan-emi-tips" className="px-4 py-2 text-sm font-medium text-brand-600 bg-brand-50 hover:bg-brand-100 rounded-lg transition-colors">5 Strategies to Reduce Your Home Loan EMI</a>
        </div>
      </section>
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">How EMI is Calculated — Formula &amp; Examples</h2>

        <h3 className="text-lg font-semibold text-gray-800 mb-2">The EMI Formula</h3>
        <p className="text-gray-700 leading-relaxed mb-3">
          EMI is calculated using the <strong>reducing balance method</strong>. The standard formula is:
        </p>
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-4 font-mono text-sm space-y-2">
          <p>EMI = P × R × (1 + R)^N ÷ [(1 + R)^N − 1]</p>
          <p className="font-sans text-gray-600 text-xs mt-2">P = Principal loan amount | R = Monthly interest rate (Annual rate ÷ 12 ÷ 100) | N = Loan tenure in months</p>
        </div>
        <p className="text-gray-700 leading-relaxed mb-5">
          Each EMI comprises two parts: an <strong>interest component</strong> (high in early months) and a <strong>principal component</strong> (which grows over time). This is why the first few years of a home loan feel like you&apos;re not reducing the principal — most of your payment goes toward interest.
        </p>

        <h3 className="text-lg font-semibold text-gray-800 mb-2">Worked Example — ₹30 Lakh Home Loan at 8.5%</h3>
        <p className="text-gray-700 leading-relaxed mb-3">
          Loan: <strong>₹30,00,000</strong> | Rate: <strong>8.5% p.a.</strong> | Tenure: <strong>20 years (240 months)</strong>
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1 mb-5">
          <li>Monthly EMI ≈ <strong>₹26,035</strong></li>
          <li>Total amount paid = ₹26,035 × 240 = <strong>₹62,48,400</strong></li>
          <li>Total interest paid = ₹62,48,400 − ₹30,00,000 = <strong>₹32,48,400</strong></li>
          <li>Month 1: Interest = ₹21,250 | Principal = ₹4,785</li>
          <li>Month 120: Interest = ₹13,470 | Principal = ₹12,565</li>
        </ul>

        <h3 className="text-lg font-semibold text-gray-800 mb-3">Typical Loan EMIs at a Glance (2026)</h3>
        <div className="overflow-x-auto mb-5">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-brand-50 text-brand-800">
                <th className="text-left px-4 py-2 border border-gray-200">Loan Type</th>
                <th className="text-right px-4 py-2 border border-gray-200">Typical Rate</th>
                <th className="text-right px-4 py-2 border border-gray-200">Max Tenure</th>
                <th className="text-right px-4 py-2 border border-gray-200">EMI per ₹1 Lakh</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              <tr className="bg-white">
                <td className="px-4 py-2 border border-gray-200">Home Loan</td>
                <td className="px-4 py-2 border border-gray-200 text-right">8.25–9.5%</td>
                <td className="px-4 py-2 border border-gray-200 text-right">30 years</td>
                <td className="px-4 py-2 border border-gray-200 text-right">~₹756–₹840</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-2 border border-gray-200">Car Loan</td>
                <td className="px-4 py-2 border border-gray-200 text-right">8.5–10.5%</td>
                <td className="px-4 py-2 border border-gray-200 text-right">7 years</td>
                <td className="px-4 py-2 border border-gray-200 text-right">~₹1,545–₹1,650</td>
              </tr>
              <tr className="bg-white">
                <td className="px-4 py-2 border border-gray-200">Personal Loan</td>
                <td className="px-4 py-2 border border-gray-200 text-right">10.5–18%</td>
                <td className="px-4 py-2 border border-gray-200 text-right">5 years</td>
                <td className="px-4 py-2 border border-gray-200 text-right">~₹2,150–₹2,540</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-2 border border-gray-200">Education Loan</td>
                <td className="px-4 py-2 border border-gray-200 text-right">9.5–13%</td>
                <td className="px-4 py-2 border border-gray-200 text-right">15 years</td>
                <td className="px-4 py-2 border border-gray-200 text-right">~₹1,044–₹1,265</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 mb-6">EMI per ₹1 lakh = approximate monthly payment for a ₹1,00,000 loan at the mid-range rate and typical tenure.</p>

        <h3 className="text-lg font-semibold text-gray-800 mb-2">5 Ways to Reduce Your Loan EMI</h3>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li><strong>Negotiate a lower interest rate</strong> — a 0.5% reduction on a ₹30L home loan saves ~₹2.26 lakh over 20 years.</li>
          <li><strong>Increase the down payment</strong> — borrowing less means smaller EMI and less total interest.</li>
          <li><strong>Extend the tenure</strong> — reduces monthly outflow, though total interest cost increases.</li>
          <li><strong>Make partial prepayments</strong> — even one extra EMI a year significantly reduces tenure.</li>
          <li><strong>Balance transfer</strong> — switch to a lender with a lower rate when rates fall.</li>
        </ul>
      </section>
      <FAQSection faqs={faqs} />
    </>
  );
}
