import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import VisaContent from "./VisaContent";

export const metadata: Metadata = {
  title: "Visa & Passport Services | Welkin International Travels",
  description:
    "Expert visa assistance for 50+ countries. Tourist visa, business visa, student visa, passport renewal, reissue, and name corrections. High approval rate with professional guidance.",
};

export default function VisaServicesPage() {
  return (
    <>
      <Header />
      <VisaContent />
      <Footer />
    </>
  );
}
