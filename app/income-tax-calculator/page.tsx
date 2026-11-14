import type { Metadata } from "next";
import IncomeTaxClient from "./IncomeTaxClient";
import LastUpdatedBadge from "@/components/LastUpdatedBadge";
import JsonLd from "@/components/JsonLd";
import FAQSection from "@/components/FAQSection";

const faqs = [
  { q: "What is the difference between Old and New tax regime?", a: "The Old regime allows deductions under 80C, 80D, HRA, home loan interest, etc., but has higher tax rates. The New regime has lower slab rates but no deductions. For income up to ₹12.75 lakh, the New regime already means zero tax — the Old regime cannot beat that. At higher incomes, the break-even depends on your salary: at ₹15 lakh gross, old regime saves tax only if total deductions exceed ~₹5.4 lakh; at ₹20 lakh, the threshold rises to ~₹7 lakh. Use the calculator above to compare both instantly." },
  { q: "Who should choose the New Regime in FY 2026-27?", a: "Taxpayers with income up to ₹12 lakh pay zero tax under the New regime due to the rebate under Section 87A (effectively ₹12.75 lakh for salaried with ₹75,000 standard deduction). Those without large deductions under 80C, HRA, or home loan interest generally benefit more from the New regime. Note: NPS deduction under Section 80CCD(1B) (₹50,000 extra) is available only under the Old regime — if you actively invest in NPS, factor this in. Use the calculator above to compare both instantly." },
  { q: "What is included in Section 80C?", a: "Section 80C deductions (up to ₹1.5 lakh) include: EPF/PF contributions, PPF deposits, ELSS mutual funds, life insurance premiums, NSC, 5-year tax-saving FD, home loan principal repayment, tuition fees for children, and Sukanya Samriddhi Yojana." },
  { q: "What is the income tax slab for FY 2026-27 under the New regime?", a: "Under the New regime for FY 2026-27: ₹0–4 lakh = Nil, ₹4–8 lakh = 5%, ₹8–12 lakh = 10%, ₹12–16 lakh = 15%, ₹16–20 lakh = 20%, ₹20–24 lakh = 25%, above ₹24 lakh = 30%. Income up to ₹12 lakh is effectively tax-free due to the rebate under Section 87A." },
  { q: "What is the standard deduction for salaried employees in FY 2026-27?", a: "The standard deduction is ₹75,000 for salaried employees under the New tax regime for FY 2026-27 (increased from ₹50,000). Under the Old regime, it remains ₹50,000." },
  { q: "How is income tax calculated in India?", a: "Income tax is calculated on your total taxable income after deductions. The net income is applied to the applicable tax slabs (New or Old regime), then surcharge and health & education cess (4%) are added. A rebate under Section 87A is available if income is within the threshold." },
  { q: "What is Section 87A rebate in FY 2026-27?", a: "Under the New tax regime, individuals with taxable income up to ₹12 lakh get a full rebate under Section 87A, making their effective tax zero. Under the Old regime, the rebate is ₹12,500 for income up to ₹5 lakh." },
];

export const metadata: Metadata = {
  title: "Income Tax Calculator 2026-27 — New vs Old Tax Regime India",
  description: "Free income tax calculator for FY 2026-27 (AY 2027-28). Compare Old vs New tax regime slabs instantly. Find which regime saves you more tax — no login needed.",
  alternates: { canonical: "https://www.paisabatao.in/income-tax-calculator" },
  openGraph: { url: "https://www.paisabatao.in/income-tax-calculator", type: "website", locale: "en_IN", siteName: "PaisaBatao" },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Income Tax Calculator 2026-27",
  url: "https://www.paisabatao.in/income-tax-calculator",
  description: "Free income tax calculator for FY 2026-27. Compare Old vs New tax regime and calculate your tax liability instantly.",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  creator: { "@type": "Organization", name: "PaisaBatao", url: "https://www.paisabatao.in" },
};

export default function IncomeTaxPage() {
  return (
    <>
      <JsonLd data={schema} />
      <div>
        <div className="max-w-4xl mx-auto px-4 pt-6 pb-2">
          <LastUpdatedBadge />
        </div>
        <IncomeTaxClient />
      </div>
      <FAQSection faqs={faqs} />
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
        <h2 className="text-base font-semibold text-gray-700 mb-3">Related Tax Guides</h2>
        <div className="flex flex-wrap gap-3">
          <a href="/blog/which-itr-form-to-file-ay-2026-27" className="px-4 py-2 text-sm font-medium text-brand-600 bg-brand-50 hover:bg-brand-100 rounded-lg transition-colors">Which ITR Form to File? ITR-1 vs ITR-2 vs ITR-3 vs ITR-4</a>
          <a href="/blog/how-to-file-itr-fy-2025-26" className="px-4 py-2 text-sm font-medium text-brand-600 bg-brand-50 hover:bg-brand-100 rounded-lg transition-colors">How to File ITR Online for FY 2025-26 — Step by Step</a>
          <a href="/blog/itr-filing-last-date-2026" className="px-4 py-2 text-sm font-medium text-brand-600 bg-brand-50 hover:bg-brand-100 rounded-lg transition-colors">ITR Filing Last Date 2026 — All Deadlines</a>
        </div>
      </section>
    </>
  );
}
