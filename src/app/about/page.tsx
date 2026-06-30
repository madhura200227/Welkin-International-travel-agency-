import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About Us | Welkin International Travels - Pune's Trusted Travel Consultancy",
  description:
    "Learn about Welkin International Travels — our journey, mission, vision, and why thousands of travellers trust us for their international holidays, visas, and travel planning.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <AboutContent />
      <Footer />
    </>
  );
}
