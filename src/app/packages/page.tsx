import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PackagesContent from "./PackagesContent";

export const metadata: Metadata = {
  title: "Holiday Packages | Welkin International Travels",
  description:
    "Explore our curated international and domestic holiday packages. Customized itineraries, luxury stays, and memorable experiences crafted just for you.",
};

export default function PackagesPage() {
  return (
    <>
      <Header />
      <PackagesContent />
      <Footer />
    </>
  );
}
