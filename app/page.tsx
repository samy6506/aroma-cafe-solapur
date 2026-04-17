import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { MenuSection } from "@/components/menu-section"
import { GallerySection } from "@/components/gallery-section"
import { ReviewsSection } from "@/components/reviews-section"
import { Footer } from "@/components/footer"
import { FloatingSocials } from "@/components/floating-socials"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <MenuSection />
      <section id="gallery">
        <GallerySection />
      </section>
      <section id="reviews">
        <ReviewsSection />
      </section>
      <Footer />
      <FloatingSocials />
    </main>
  )
}
