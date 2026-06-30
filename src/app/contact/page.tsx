import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact Us | Welkin International Travels - Get a Free Travel Consultation",
  description:
    "Get in touch with Welkin International Travels for travel inquiries, visa assistance, holiday packages, and corporate travel management. Visit us in Pune or request a callback.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <ContactContent />
      <Footer />
    </>
  );
}
