import { Navbar } from "@/components/Navbar"
import { HeroSection } from "@/components/HeroSection"
import { StatsSection } from "@/components/StatsSection"
import { MenuSection } from "@/components/MenuSection"
import { AboutSection } from "@/components/AboutSection"
import { GallerySection } from "@/components/GallerySection"
import { TestimonialsSection } from "@/components/TestimonialsSection"
import { ReservationSection } from "@/components/ReservationSection"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div style={{ overflowX: "clip" }}>
      <Navbar />
      <HeroSection />
      <StatsSection />
      <MenuSection />
      <AboutSection />
      <GallerySection />
      <TestimonialsSection />
      <ReservationSection />
      <Footer />
    </div>
  )
}
