import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CorporateContent from "./CorporateContent";

export const metadata: Metadata = {
  title: "Corporate Travel Management | Welkin International Travels",
  description:
    "Comprehensive corporate travel solutions including flight and hotel bookings, MICE travel, dedicated account managers, and expense optimization for businesses.",
};

export default function CorporatePage() {
  return (
    <>
      <Header />
      <CorporateContent />
      <Footer />
    </>
  );
}
