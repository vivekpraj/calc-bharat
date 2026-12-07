import { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | PaisaBatao",
  description: "Report a bug, suggest a calculator, or send us feedback. We respond within 24–48 hours.",
  alternates: { canonical: "https://www.paisabatao.in/contact" },
};

export default function ContactPage() {
  return <ContactForm />;
}
