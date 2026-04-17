"use client"

import { Button } from "@/components/ui/button"
import { MapPin, Clock, ChevronDown } from "lucide-react"

export function Hero() {
  const scrollToMenu = () => {
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToVisit = () => {
    document.getElementById("visit")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/hero.webp"
          alt="Catena Coffee Cafe interior with fairy lights and botanical decor"
          className="w-full h-full object-cover blur-[3px] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
      </div>

      {/* Main Content - Clean & Simple */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-16 flex flex-col items-center">
        {/* Centered Hero Logo */}
        <img
          src="/logo.png"
          alt="Catena Coffee Logo"
          className="h-24 md:h-32 w-auto object-contain mb-2 mx-auto drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)] hover:scale-105 transition-transform duration-500"
        />

        {/* Top Tag - Luxury Letter Spacing */}
        <p className="text-teal-300 text-xs md:text-sm font-bold tracking-[0.3em] uppercase mb-4 drop-shadow-md">
          Best Coffee Lounge Ever
        </p>

        {/* Main Headline */}
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight text-balance drop-shadow-lg">
          Solapur's First French Theme Rooftop Cafe
        </h1>

        {/* Sub-headline - Airy & Elegant */}
        <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed drop-shadow-md font-light tracking-wide italic">
          Enjoy 20 unique coffee varieties, signature pastas, and 100% pure veg masterpieces.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center w-full">
          <Button
            size="lg"
            onClick={scrollToMenu}
            className="bg-teal-500 hover:bg-teal-400 text-white rounded-full px-8 py-6 text-base font-semibold transition-all duration-300 hover:scale-105 shadow-lg shadow-teal-500/30"
          >
            Explore Menu
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={scrollToVisit}
            className="border-white/40 bg-white/10 text-white hover:bg-white/20 rounded-full px-8 py-6 text-base font-semibold backdrop-blur-sm transition-all duration-300 hover:scale-105"
          >
            Visit Us
          </Button>
        </div>
      </div>

      {/* Bottom Info Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent pt-16 pb-8">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-white/80 text-sm">
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-teal-400" />
              Hotel Orient Elite, Solapur
            </span>
            <span className="hidden sm:block w-1.5 h-1.5 rounded-full bg-teal-400/60" />
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-teal-400" />
              Open Daily 9 AM - 11 PM
            </span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button 
        onClick={scrollToMenu}
        className="absolute bottom-24 sm:bottom-20 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-8 h-8 animate-bounce" />
      </button>
    </section>
  )
}