import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import YogaCategories from "@/components/sections/YogaCategories";
import TeacherShowcase from "@/components/sections/TeacherShowcase";
import ComparisonTable from "@/components/sections/ComparisonTable";
import Pricing from "@/components/sections/Pricing";
import Testimonials from "@/components/sections/Testimonials";
import FreeTrialBanner from "@/components/sections/FreeTrialBanner";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <YogaCategories />
        <TeacherShowcase />
        <Testimonials />
        <ComparisonTable />
        <Pricing />
        <FreeTrialBanner />
      </main>
      <Footer />
    </>
  );
}
