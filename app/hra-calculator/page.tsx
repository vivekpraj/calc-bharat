import type { Metadata } from "next";
import HRACalculatorClient from "./HRACalculatorClient";
import LastUpdatedBadge from "@/components/LastUpdatedBadge";
import JsonLd from "@/components/JsonLd";
import FAQSection from "@/components/FAQSection";

const faqs = [
  { q: "How is HRA exemption calculated under Section 10(13A)?", a: "HRA exemption is the minimum of: (1) Actual HRA received from employer, (2) 50% of basic salary for metro cities or 40% for non-metro cities, (3) Actual rent paid minus 10% of basic salary. The lowest of these three amounts is exempt from tax." },
  { q: "Which cities are considered metro cities for HRA in 2026?", a: "As per Budget 2026, eight cities qualify as metro cities for 50% HRA exemption: Mumbai, Delhi, Kolkata, Chennai, Hyderabad, Pune, Bengaluru, and Ahmedabad. All other cities are non-metro, where the HRA exemption is 40% of basic salary." },
  { q: "Can I claim HRA if I pay rent to my parents?", a: "Yes, you can pay rent to your parents and claim HRA exemption. However, the rent agreement must be genuine, and your parents must declare the rental income in their ITR. This is a legitimate tax-saving strategy, especially when parents are in a lower tax bracket." },
  { q: "Can I claim both HRA and home loan deduction?", a: "Yes. You can claim both HRA (if you live in a rented house in a different city where you work) and home loan deduction (for a self-owned house in another city or that is under construction). Both can be claimed simultaneously if conditions are met." },
  { q: "What if my employer does not provide HRA?", a: "If HRA is not part of your salary structure, you cannot claim Section 10(13A) exemption. However, you can claim deduction under Section 80GG for rent paid, subject to certain conditions: you must not own a house in the city you work, your spouse/minor child should not own a house there, and maximum deduction is ₹5,000/month or 25% of total income, whichever is less." },
];

export const metadata: Metadata = {
  title: "HRA Exemption Calculator 2026 India — Section 10(13A) Tax Benefit",
  description: "Free HRA exemption calculator India FY 2026-27. Calculate HRA tax exemption under Section 10(13A) for metro cities: Mumbai, Delhi, Bengaluru, Chennai and more.",
  alternates: { canonical: "https://www.paisabatao.in/hra-calculator" },
  openGraph: {
    url: "https://www.paisabatao.in/hra-calculator",
    type: "website",
    locale: "en_IN",
    siteName: "PaisaBatao",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "HRA Exemption Calculator India",
  url: "https://www.paisabatao.in/hra-calculator",
  description: "Free HRA exemption calculator under Section 10(13A). Calculate HRA tax exemption for metro and non-metro cities in India.",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  creator: { "@type": "Organization", name: "PaisaBatao", url: "https://www.paisabatao.in" },
};

export default function HRACalculatorPage() {
  return (
    <>
      <JsonLd data={schema} />
      <div>
        <div className="max-w-4xl mx-auto px-4 pt-6 pb-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">HRA Exemption Calculator</h1>
          <p className="text-gray-500 text-sm mb-2">Calculate your HRA tax exemption under Section 10(13A) of the Income Tax Act.</p>
          <LastUpdatedBadge label="HRA rules updated for FY 2026-27" />
        </div>
        <HRACalculatorClient showH1={false} />
      </div>
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How HRA Exemption is Calculated — Section 10(13A)</h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            House Rent Allowance (HRA) is one of the most valuable tax-saving components in a salaried employee&apos;s pay structure. Under Section 10(13A) of the Income Tax Act, the HRA exemption is the <strong>lowest</strong> of these three amounts:
          </p>
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-4 space-y-2 text-sm font-mono">
            <p><strong>1.</strong> Actual HRA received from employer</p>
            <p><strong>2.</strong> 50% of Basic Salary (metro) or 40% of Basic Salary (non-metro)</p>
            <p><strong>3.</strong> Actual Rent Paid − 10% of Basic Salary</p>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Worked Example — Mumbai Employee</h3>
          <p className="text-gray-700 leading-relaxed mb-3">
            Basic Salary = <strong>₹50,000/month</strong>, HRA received = <strong>₹20,000/month</strong>, Rent paid = <strong>₹18,000/month</strong>, City = <strong>Mumbai (metro)</strong>
          </p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-brand-50 text-brand-800">
                  <th className="text-left px-4 py-2 border border-gray-200">Component</th>
                  <th className="text-right px-4 py-2 border border-gray-200">Monthly</th>
                  <th className="text-right px-4 py-2 border border-gray-200">Annual</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr className="bg-white">
                  <td className="px-4 py-2 border border-gray-200">1. Actual HRA received</td>
                  <td className="px-4 py-2 border border-gray-200 text-right">₹20,000</td>
                  <td className="px-4 py-2 border border-gray-200 text-right">₹2,40,000</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-4 py-2 border border-gray-200">2. 50% of Basic (metro)</td>
                  <td className="px-4 py-2 border border-gray-200 text-right">₹25,000</td>
                  <td className="px-4 py-2 border border-gray-200 text-right">₹3,00,000</td>
                </tr>
                <tr className="bg-white">
                  <td className="px-4 py-2 border border-gray-200">3. Rent − 10% of Basic</td>
                  <td className="px-4 py-2 border border-gray-200 text-right">₹13,000</td>
                  <td className="px-4 py-2 border border-gray-200 text-right">₹1,56,000</td>
                </tr>
                <tr className="bg-brand-50 font-semibold text-brand-800">
                  <td className="px-4 py-2 border border-gray-200">HRA Exemption (Lowest)</td>
                  <td className="px-4 py-2 border border-gray-200 text-right">₹13,000</td>
                  <td className="px-4 py-2 border border-gray-200 text-right">₹1,56,000</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed">
            ₹1,56,000 per year is exempt. The remaining ₹84,000 (₹2,40,000 − ₹1,56,000) is taxable as salary income.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Metro vs Non-Metro Cities (FY 2026-27)</h3>
          <p className="text-gray-700 leading-relaxed mb-3">
            The 50% metro exemption covers eight cities: <strong>Mumbai, Delhi, Kolkata, Chennai, Hyderabad, Pune, Bengaluru, and Ahmedabad</strong>. All other cities use the 40% cap. If you recently relocated to one of these cities, ensure your employer updates the HRA structure in your Form 16.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-xl p-4">
              <p className="text-sm font-semibold text-green-800 mb-2">Metro Cities (50% limit)</p>
              <p className="text-sm text-green-700">Mumbai, Delhi, Kolkata, Chennai, Hyderabad, Pune, Bengaluru, Ahmedabad</p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <p className="text-sm font-semibold text-blue-800 mb-2">Non-Metro Cities (40% limit)</p>
              <p className="text-sm text-blue-700">Jaipur, Lucknow, Chandigarh, Kochi, Indore, Surat, Patna, and all others</p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Common Mistakes That Cost Tax Savings</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li><strong>Not submitting rent receipts on time:</strong> Employers require receipts (with landlord PAN for rent above ₹1 lakh/year) before the February payroll run. Missing the deadline forces TDS on the full HRA.</li>
            <li><strong>Paying rent to a spouse:</strong> Not allowed — the Income Tax Act treats a husband and wife as one unit. Rent paid to parents is valid if properly documented and they declare it as income.</li>
            <li><strong>Claiming HRA under the New Tax Regime:</strong> Section 10(13A) exemption is not available under the new regime. Switch to the old regime only if HRA + other deductions outweigh the lower slab rates.</li>
            <li><strong>Forgetting Section 80GG:</strong> If your salary has no HRA component, claim rent deduction under Section 80GG (up to ₹5,000/month or ₹60,000/year) under the old regime.</li>
          </ul>
          <p className="text-xs text-gray-500 mt-3">Source: Section 10(13A), Income Tax Act 1961, as amended for FY 2026-27.</p>
        </div>
      </section>
      <FAQSection faqs={faqs} />
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
        <h2 className="text-base font-semibold text-gray-700 mb-3">Related Guide</h2>
        <div className="flex flex-wrap gap-3">
          <a href="/blog/hra-exemption-guide" className="px-4 py-2 text-sm font-medium text-brand-600 bg-brand-50 hover:bg-brand-100 rounded-lg transition-colors">HRA Exemption Guide — Formula, Tips & Common Mistakes</a>
        </div>
      </section>
    </>
  );
}
