import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { EventCarousel } from "@/components/event-carousel"
import { ImageMosaic } from "@/components/image-mosaic"
import { BlogSection } from "@/components/blog-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <EventCarousel />
      <ImageMosaic />
      <BlogSection />
      <Footer />
    </main>
  )
}
