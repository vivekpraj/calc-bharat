import type { Metadata } from "next";
import SalaryCalculatorClient from "./SalaryCalculatorClient";
import LastUpdatedBadge from "@/components/LastUpdatedBadge";
import JsonLd from "@/components/JsonLd";
import FAQSection from "@/components/FAQSection";

const faqs = [
  { q: "What is the difference between CTC and in-hand salary?", a: "CTC (Cost to Company) is the total amount a company spends on an employee including salary, PF contribution, gratuity, insurance, and other benefits. In-hand salary (take-home) is what you actually receive after deducting employee PF (12% of basic), professional tax (up to ₹200/month), and income tax (TDS). Typically, in-hand salary is 70–80% of CTC." },
  { q: "How much PF is deducted from salary in India?", a: "Employee PF contribution is 12% of the basic salary + DA (Dearness Allowance). The employer also contributes 12%, of which 8.33% goes to EPS (Employee Pension Scheme, capped at ₹1,250/month) and 3.67% to EPF. PF is only applicable if basic salary is up to ₹15,000; beyond that, contribution is optional." },
  { q: "What is professional tax and how much is it?", a: "Professional tax is a state-level tax levied on salaried employees. The maximum is ₹2,400 per year (₹200/month). Not all states levy professional tax — Maharashtra, Karnataka, West Bengal, Andhra Pradesh, Tamil Nadu, Gujarat, and Telangana are the major ones. It is deducted by the employer." },
  { q: "What is the standard deduction for salaried employees?", a: "Under the New tax regime for FY 2026-27, the standard deduction is ₹75,000. Under the Old regime, it is ₹50,000. This is a flat deduction from gross salary income before calculating tax, available to all salaried individuals without needing any proof or investment." },
  { q: "How is gratuity calculated?", a: "Gratuity = (Last drawn salary × 15 × Years of service) / 26. 'Last drawn salary' means basic + DA. It is payable after 5 years of continuous service. The maximum tax-exempt gratuity under the Payment of Gratuity Act is ₹20 lakh." },
];

export const metadata: Metadata = {
  title: "CTC to In-Hand Salary Calculator 2026-27 India",
  description: "Free salary calculator India FY 2026-27. Break down CTC into Basic, HRA, PF, Special Allowance and get exact net in-hand take-home salary after all deductions.",
  alternates: { canonical: "https://www.paisabatao.in/salary-calculator" },
  openGraph: {
    url: "https://www.paisabatao.in/salary-calculator",
    type: "website",
    locale: "en_IN",
    siteName: "PaisaBatao",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "CTC to In-Hand Salary Calculator",
  url: "https://www.paisabatao.in/salary-calculator",
  description: "Free salary calculator. Break down your CTC into Basic, HRA, PF, Special Allowance and calculate net in-hand salary for FY 2026-27.",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  creator: { "@type": "Organization", name: "PaisaBatao", url: "https://www.paisabatao.in" },
};

export default function SalaryCalculatorPage() {
  return (
    <>
      <JsonLd data={schema} />
      <div>
        <div className="max-w-4xl mx-auto px-4 pt-6 pb-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">Salary / CTC Calculator</h1>
          <p className="text-gray-500 text-sm mb-2">Break down your CTC and calculate your net monthly in-hand salary.</p>
          <LastUpdatedBadge label="New tax regime defaults updated for FY 2026-27" />
        </div>
        <SalaryCalculatorClient showH1={false} />
      </div>
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding Your CTC vs Take-Home Salary</h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            CTC (Cost to Company) is the total annual amount your employer spends on you — but it is not what lands in your bank account. Your actual in-hand salary is significantly lower because of mandatory deductions like Employee Provident Fund (EPF), Professional Tax, and income tax (TDS). Most salaried employees are surprised to find their take-home is 70–80% of CTC.
          </p>
          <p className="text-gray-700 leading-relaxed mb-3">
            A typical CTC is broken into several components: Basic Salary (usually 40–50% of CTC), HRA (40–50% of Basic for metros), Special Allowance (the balancing figure), Employer PF (12% of Basic, up to ₹1,800/month), and sometimes LTA, Medical Allowance, and performance bonus. Only some components are fully taxable; others carry exemptions.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Worked Example: ₹10 Lakh CTC in FY 2026-27</h3>
          <p className="text-gray-700 leading-relaxed mb-3">
            Assume a ₹10 lakh annual CTC for a Bengaluru-based employee under the New Tax Regime:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-3">
            <li>Basic Salary: ₹4,00,000/year (₹33,333/month)</li>
            <li>HRA: ₹2,00,000/year (₹16,667/month)</li>
            <li>Special Allowance: ₹2,15,600/year</li>
            <li>Employer PF (12% of Basic): ₹48,000/year — this is in CTC but NOT in your salary account</li>
            <li>Gratuity provision (~4.81% of Basic): ₹19,240/year — also in CTC, not cash</li>
          </ul>
          <p className="text-gray-700 leading-relaxed mb-3">
            Gross salary (cash components): ₹8,15,600. After Employee PF deduction (₹48,000) and Professional Tax (₹2,400 in Karnataka), gross taxable income ≈ ₹7,65,200. Under New Regime with ₹75,000 standard deduction, taxable income ≈ ₹6,90,200. Income tax = ₹0 — the Section 87A rebate eliminates tax entirely for taxable income up to ₹12 lakh. Monthly in-hand: approximately ₹63,800 (₹7,65,200 ÷ 12).
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">New Regime vs Old Regime: Which Saves More?</h3>
          <p className="text-gray-700 leading-relaxed mb-3">
            For FY 2026-27, the <strong>New Tax Regime is now the default</strong>. It offers lower slab rates but strips most exemptions (HRA, LTA, 80C, 80D). The Old Regime retains all deductions but has higher rates. Use this rule of thumb:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-3">
            <li><strong>New Regime is better</strong> if your deductions (HRA + 80C + 80D + NPS) are below ₹3–3.75 lakh/year.</li>
            <li><strong>Old Regime is better</strong> if you have a high HRA (metro city), max out 80C (₹1.5L), pay health insurance (₹25K), and contribute to NPS (₹50K under 80CCD(1B)).</li>
            <li>At ₹10L CTC, the crossover point is roughly when total deductions exceed ₹2.5–3 lakh.</li>
          </ul>
          <p className="text-gray-700 leading-relaxed">
            The standard deduction under the New Regime is ₹75,000 for FY 2026-27, up from ₹50,000 under the Old Regime — this alone narrows the gap considerably at lower income levels.
          </p>
        </div>
      </section>
      <FAQSection faqs={faqs} />
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
        <h2 className="text-base font-semibold text-gray-700 mb-3">Related Guide</h2>
        <div className="flex flex-wrap gap-3">
          <a href="/blog/new-vs-old-tax-regime-2025" className="px-4 py-2 text-sm font-medium text-brand-600 bg-brand-50 hover:bg-brand-100 rounded-lg transition-colors">New vs Old Tax Regime 2026 — Which Is Better for You?</a>
        </div>
      </section>
    </>
  );
}
