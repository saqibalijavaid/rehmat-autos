import JsonLd from "@/components/JsonLd";
import Hero from "@/components/home/Hero";
import TrustStrip from "@/components/home/TrustStrip";
import FinderSection from "@/components/home/FinderSection";
import Categories from "@/components/home/Categories";
import Featured from "@/components/home/Featured";
import EngineSwap from "@/components/home/EngineSwap";
import HowItWorks from "@/components/home/HowItWorks";
import WarrantySection from "@/components/home/WarrantySection";
import Reviews from "@/components/home/Reviews";
import LocationSection from "@/components/home/LocationSection";
import FaqSection from "@/components/home/FaqSection";
import { faqs } from "@/data/faq";
import { faqJsonLd } from "@/lib/seo";

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={faqJsonLd(faqs.map((f) => ({ question: f.question.en, answer: f.answer.en })))}
      />
      <Hero />
      <TrustStrip />
      <FinderSection />
      <Categories />
      <Featured />
      <EngineSwap />
      <HowItWorks />
      <WarrantySection />
      <Reviews />
      <LocationSection />
      <FaqSection />
    </>
  );
}
