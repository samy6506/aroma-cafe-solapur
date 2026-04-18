"use client"

import { useState, useEffect } from "react"
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react"

const images = [
  {
    src: "/aroma-1.webp",
    alt: "Aroma Cafe's signature floral wall with elegant lighting",
    span: "md:col-span-2 md:row-span-2"
  },
  {
    src: "/aroma-2.webp",
    alt: "Beautiful open-air rooftop seating with comfortable sofas",
    span: ""
  },
  {
    src: "/aroma-3.webp",
    alt: "Cozy bamboo-roof dining area perfect for family gatherings",
    span: ""
  },
  {
    src: "/aroma-4.webp",
    alt: "Evening rooftop ambiance with warm string lights",
    span: "md:col-span-2"
  },
  {
    src: "/aroma-5.webp",
    alt: "Intimate canopy seating with warm, atmospheric lighting",
    span: ""
  },
  {
    src: "/aroma-6.webp",
    alt: "The 'Dark Room' lounge featuring vibrant neon wall art",
    span: ""
  },
]

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  // Prevent scrolling when lightbox is open
  useEffect(() => {
    if (selectedIndex !== null) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [selectedIndex])

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % images.length)
    }
  }

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + images.length) % images.length)
    }
  }

  return (
    <section id="gallery" className="py-20 md:py-32 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-primary font-medium tracking-wider uppercase text-sm">Gallery</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-3 mb-4">
            A Visual Feast
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Take a look at our excellent ambiance and mouth-watering dishes.
            The perfect place to spend quality time with family and friends.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              onClick={() => setSelectedIndex(index)}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer ${image.span}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover aspect-square transition-transform duration-700 group-hover:scale-110"
              />
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="bg-white/20 backdrop-blur-md p-3 rounded-full border border-white/30 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <Maximize2 className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedIndex !== null && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 md:p-10 animate-in fade-in duration-300"
            onClick={() => setSelectedIndex(null)}
          >
            {/* Close Button */}
            <button
              className="absolute top-6 right-6 z-[110] p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
              onClick={() => setSelectedIndex(null)}
            >
              <X className="w-8 h-8" />
            </button>

            {/* Navigation Buttons */}
            <button
              className="absolute left-4 md:left-10 z-[110] p-3 bg-white/5 hover:bg-white/10 text-white rounded-full transition-all hidden md:block"
              onClick={handlePrev}
            >
              <ChevronLeft className="w-10 h-10" />
            </button>

            <button
              className="absolute right-4 md:right-10 z-[110] p-3 bg-white/5 hover:bg-white/10 text-white rounded-full transition-all hidden md:block"
              onClick={handleNext}
            >
              <ChevronRight className="w-10 h-10" />
            </button>

            {/* Main Image */}
            <div className="relative max-w-5xl w-full h-full flex flex-col items-center justify-center gap-4">
              <img
                src={images[selectedIndex].src}
                alt={images[selectedIndex].alt}
                className="max-h-[80vh] w-auto object-contain rounded-lg shadow-2xl animate-in zoom-in-95 duration-300"
                onClick={(e) => e.stopPropagation()}
              />
              <p className="text-white/80 text-center font-light italic max-w-md">
                {images[selectedIndex].alt}
              </p>

              {/* Mobile Swipe Simulation Info */}
              <div className="flex md:hidden gap-10 mt-4">
                <button onClick={handlePrev} className="p-4 bg-white/10 rounded-full"><ChevronLeft className="w-6 h-6 text-white" /></button>
                <button onClick={handleNext} className="p-4 bg-white/10 rounded-full"><ChevronRight className="w-6 h-6 text-white" /></button>
              </div>
            </div>
          </div>
        )}

        {/* Instagram CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            Follow us on Instagram{" "}
            <a
              href="https://instagram.com/aromacafesolapur"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold hover:underline"
            >
              @aromacafesolapur
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}