import FeaturedCourses from "@/components/FeaturedCourses";
import HeroSection from "@/components/HeroSection";
import WhyChooseUs from "@/components/ui/WhyChooseUs";

export default function Home() {
  return (
    <main className="min-h-[200vh] bg-black/20 antialiased pt-32 px-4 space-y-12">
    <HeroSection />
    <FeaturedCourses />
    <WhyChooseUs />  
    </main>
  );
}