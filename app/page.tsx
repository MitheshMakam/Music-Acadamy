import FeaturedCourses from "@/components/FeaturedCourses";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import Instructor from "@/components/Instructor";
import TestimonialCards from "@/components/TestimonialCards";
import WhyChooseUs from "@/components/ui/WhyChooseUs";
import UpcomingWebinars from "@/components/UpcomingWebinars";

export default function Home() {
  return (
    <main className="min-h-[200vh] bg-black/20 antialiased pt-32 px-4 space-y-12">
    <HeroSection />
    <FeaturedCourses />
    <WhyChooseUs />
    <TestimonialCards />  
    <UpcomingWebinars />
    <Instructor />
    <Footer/>
    </main>
  );
}