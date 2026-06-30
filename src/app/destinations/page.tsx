import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import DestinationsContent from "./DestinationsContent";

export const metadata: Metadata = {
  title: "Destinations | Welkin International Travels",
  description:
    "Explore our premium travel destinations across the globe. From the luxury of Dubai and Europe to the tropical paradise of Bali and Thailand.",
};

export default function DestinationsPage() {
  return (
    <>
      <Header />
      <DestinationsContent />
      <Footer />
    </>
  );
}
