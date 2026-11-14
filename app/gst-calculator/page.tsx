import type { Metadata } from "next";
import { Suspense } from "react";
import GSTCalculatorClient from "./GSTCalculatorClient";
import JsonLd from "@/components/JsonLd";
import FAQSection from "@/components/FAQSection";

const faqs = [
  { q: "What is GST?", a: "GST (Goods and Services Tax) is a unified indirect tax levied on the supply of goods and services across India. It replaced multiple taxes like VAT, service tax, and excise duty. Following the 56th GST Council meeting (held September 3–4, 2025; rates effective September 22, 2025), GST now follows a simplified structure with four main slabs: 0%, 5%, 18%, and 40%." },
  { q: "What are the GST tax slabs in India 2026?", a: "After the GST 2.0 reform (56th Council Meeting, September 3–4, 2025; effective September 22, 2025), the main GST slabs are: 0% (essentials — fresh produce, milk, eggs, lifesaving drugs, individual life & health insurance premiums), 5% (packaged food, medicines, standalone restaurant meals, essential goods), 18% (most goods and services including electronics), and 40% (luxury and sin goods — premium cars, tobacco, aerated drinks). Special rates: 3% on gold/silver jewellery. The old 12% and 28% slabs have been removed." },
  { q: "What is the difference between CGST, SGST and IGST?", a: "CGST (Central GST) and SGST (State GST) are levied on intra-state transactions and are split equally between the Centre and State. IGST (Integrated GST) is levied on inter-state transactions and imports, collected entirely by the Centre. For example, an 18% GST within Maharashtra = 9% CGST + 9% SGST." },
  { q: "How do I calculate GST on a price?", a: "To add GST: GST Amount = Original Price × GST Rate / 100. Total Price = Original Price + GST Amount. To remove GST from an inclusive price: Original Price = Inclusive Price × 100 / (100 + GST Rate). GST Amount = Inclusive Price − Original Price." },
  { q: "Who needs to register for GST in India?", a: "GST registration is mandatory if your annual turnover exceeds ₹40 lakh for goods (₹20 lakh for services, ₹10 lakh for North-Eastern states). It is also mandatory for interstate suppliers, e-commerce operators, and those making taxable supplies regardless of turnover." },
  { q: "What is the GST composition scheme?", a: "The composition scheme is for small businesses with turnover up to ₹1.5 crore for goods (₹50 lakh for service providers under Section 10(2A)). They pay a flat tax rate (1% for manufacturers, 5% for restaurants, 6% for services) instead of regular GST slabs and file quarterly returns instead of monthly." },
];

export const metadata: Metadata = {
  title: "GST Calculator India 2026 — Add or Remove GST Online Free",
  description: "Free GST calculator India 2026. Add or remove GST with CGST, SGST & IGST breakdown. Updated for GST 2.0 slabs: 0%, 5%, 18%, 40% (Sep 2025 reform). No login needed.",
  alternates: { canonical: "https://www.paisabatao.in/gst-calculator" },
  openGraph: { url: "https://www.paisabatao.in/gst-calculator", type: "website", locale: "en_IN", siteName: "PaisaBatao" },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "GST Calculator India",
  url: "https://www.paisabatao.in/gst-calculator",
  description: "Free GST calculator for India. Add or remove GST with CGST, SGST & IGST breakdown for all slabs.",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  creator: { "@type": "Organization", name: "PaisaBatao", url: "https://www.paisabatao.in" },
};

export default function GSTCalculatorPage() {
  return (
    <>
      <JsonLd data={schema} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-0">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">GST Calculator</h1>
        <p className="text-gray-500 text-sm mb-6">Calculate GST amount with CGST, SGST &amp; IGST breakdown. Supports all GST 2.0 slabs.</p>
      </div>
      <Suspense fallback={<div className="animate-pulse h-[480px] bg-gray-100 rounded-xl m-4" />}>
        <GSTCalculatorClient showH1={false} />
      </Suspense>
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">How GST is Calculated in India — Formula &amp; Examples</h2>

        <h3 className="text-lg font-semibold text-gray-800 mb-2">GST Calculation Formula</h3>
        <p className="text-gray-700 leading-relaxed mb-3">
          GST calculation depends on whether the price you have is <strong>exclusive</strong> (before tax) or <strong>inclusive</strong> (after tax). Use these two formulas:
        </p>
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-4 font-mono text-sm space-y-2">
          <p><strong>Add GST (exclusive price):</strong></p>
          <p className="pl-4">GST Amount = Price × GST Rate ÷ 100</p>
          <p className="pl-4">Total = Price + GST Amount</p>
          <p className="mt-2"><strong>Remove GST (inclusive price):</strong></p>
          <p className="pl-4">Original Price = Inclusive Price × 100 ÷ (100 + GST Rate)</p>
          <p className="pl-4">GST Amount = Inclusive Price − Original Price</p>
        </div>

        <h3 className="text-lg font-semibold text-gray-800 mb-2">Worked Example — ₹10,000 at 18% GST</h3>
        <p className="text-gray-700 leading-relaxed mb-3">
          Suppose you buy electronics worth <strong>₹10,000</strong> (excluding GST) and the applicable GST rate is 18%:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1 mb-3">
          <li>GST Amount = ₹10,000 × 18 ÷ 100 = <strong>₹1,800</strong></li>
          <li>Total Price (GST Inclusive) = ₹10,000 + ₹1,800 = <strong>₹11,800</strong></li>
          <li>Since this is an intra-state transaction: CGST = ₹900 + SGST = ₹900</li>
          <li>For inter-state: IGST = ₹1,800 (collected entirely by Centre)</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-5">
          Reverse calculation: if a bill shows ₹11,800 inclusive of 18% GST, the base price = ₹11,800 × 100 ÷ 118 = <strong>₹10,000</strong>, and GST = ₹1,800.
        </p>

        <h3 className="text-lg font-semibold text-gray-800 mb-3">GST Slab Quick Reference (2026)</h3>
        <p className="text-gray-700 leading-relaxed mb-3">
          Following the <strong>56th GST Council Meeting (held September 3–4, 2025; rates effective September 22, 2025)</strong>, India moved to a simplified 4-slab structure under GST 2.0. The old 12% and 28% slabs were removed:
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-brand-50 text-brand-800">
                <th className="text-left px-4 py-2 border border-gray-200 rounded-tl-lg">GST Rate</th>
                <th className="text-left px-4 py-2 border border-gray-200">Category</th>
                <th className="text-left px-4 py-2 border border-gray-200 rounded-tr-lg">Examples</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              <tr className="bg-white">
                <td className="px-4 py-2 border border-gray-200 font-semibold">0%</td>
                <td className="px-4 py-2 border border-gray-200">Essential goods</td>
                <td className="px-4 py-2 border border-gray-200">Fresh vegetables, milk, eggs, lifesaving medicines, individual life &amp; health insurance premiums</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-2 border border-gray-200 font-semibold">3%</td>
                <td className="px-4 py-2 border border-gray-200">Precious metals</td>
                <td className="px-4 py-2 border border-gray-200">Gold, silver, diamond jewellery</td>
              </tr>
              <tr className="bg-white">
                <td className="px-4 py-2 border border-gray-200 font-semibold">5%</td>
                <td className="px-4 py-2 border border-gray-200">Low-rate goods</td>
                <td className="px-4 py-2 border border-gray-200">Packaged food, essential medicines, textile fabrics</td>
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-2 border border-gray-200 font-semibold">18%</td>
                <td className="px-4 py-2 border border-gray-200">Standard rate (most goods)</td>
                <td className="px-4 py-2 border border-gray-200">Electronics, IT services, hotels, most professional services</td>
              </tr>
              <tr className="bg-white">
                <td className="px-4 py-2 border border-gray-200 font-semibold">40%</td>
                <td className="px-4 py-2 border border-gray-200">Luxury &amp; sin goods</td>
                <td className="px-4 py-2 border border-gray-200">Premium cars, tobacco, aerated drinks, pan masala</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500">
          Source: 56th GST Council Meeting, Ministry of Finance, Government of India (held September 3–4, 2025; rates effective September 22, 2025).
        </p>
      </section>
      <FAQSection faqs={faqs} />
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
        <h2 className="text-base font-semibold text-gray-700 mb-3">Related Guide</h2>
        <div className="flex flex-wrap gap-3">
          <a href="/blog/gst-for-freelancers" className="px-4 py-2 text-sm font-medium text-brand-600 bg-brand-50 hover:bg-brand-100 rounded-lg transition-colors">GST for Freelancers & Independent Consultants — Complete Guide</a>
        </div>
      </section>
    </>
  );
}
