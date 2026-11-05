import Link from "next/link";
import { Calculator } from "lucide-react";

const FOOTER_LINKS = [
  {
    title: "Calculators",
    links: [
      { label: "GST Calculator", href: "/gst-calculator" },
      { label: "EMI Calculator", href: "/emi-calculator" },
      { label: "Home Loan EMI", href: "/home-loan-emi-calculator" },
      { label: "SIP Calculator", href: "/sip-calculator" },
      { label: "Income Tax", href: "/income-tax-calculator" },
    ],
  },
  {
    title: "Tax Tools",
    links: [
      { label: "HRA Calculator", href: "/hra-calculator" },
      { label: "Salary Calculator", href: "/salary-calculator" },
      { label: "PPF Calculator", href: "/ppf-calculator" },
      { label: "FD Calculator", href: "/fd-calculator" },
    ],
  },
  {
    title: "GST Tools",
    links: [
      { label: "GST Calculator", href: "/gst-calculator" },
      { label: "GST Invoice Generator", href: "/gst-invoice-generator" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Use", href: "/terms-of-use" },
      { label: "Blog", href: "/blog" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#0F1020] text-gray-400 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {FOOTER_LINKS.map((col) => (
            <div key={col.title}>
              <h3 className="text-white font-semibold text-sm mb-4">{col.title}</h3>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-brand-600 rounded-lg flex items-center justify-center">
              <Calculator className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-white">Paisa<span className="text-accent-400">Batao</span></span>
          </div>
          <p className="text-xs text-center">
            © {new Date().getFullYear()} PaisaBatao. Free Indian Financial Calculators. For reference only — not financial advice.
          </p>
        </div>
        <div className="mt-6 pt-4 border-t border-white/5 text-center space-y-2">
          <p className="text-xs text-gray-500">
            All calculator formulas are verified against official{" "}
            <a href="https://incometaxindia.gov.in" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400 transition-colors underline underline-offset-2">CBDT guidelines</a>
            {" "}and{" "}
            <a href="https://rbi.org.in" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400 transition-colors underline underline-offset-2">RBI notifications</a>
            . Updated every Budget season.
          </p>
          <p className="text-xs text-gray-600">
            Featured on{" "}
            <a
              href="https://www.toolpilot.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-400 transition-colors"
            >
              ToolPilot.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
