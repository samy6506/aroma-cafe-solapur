"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { MapPin, Clock, ChevronDown, ShoppingBag, X } from "lucide-react"

export function Hero() {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false)

  const scrollToMenu = () => {
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToVisit = () => {
    document.getElementById("visit")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/hero.webp"
            alt="Aroma Cafe interior"
            className="w-full h-full object-cover blur-[3px] scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        </div>

        {/* Main Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center -mt-24 md:-mt-8">

          {/* Duplicate Logo Removed from here */}

          <p className="text-teal-300 text-xs md:text-sm font-bold tracking-[0.3em] uppercase mb-4 drop-shadow-md">
            Solapur's Premium Rooftop Dining Experience
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.15] text-balance drop-shadow-lg">
            Solapur's Favorite Destination for Classic Food & Quality Time
          </h1>

          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto drop-shadow-md font-light tracking-wide italic leading-relaxed">
            Top-notch flavors, excellent ambiance, and memories that last a lifetime.
          </p>

          {/* THREE BUTTONS IN CENTER - Updated Hierarchy */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center w-full">

            {/* Secondary Button */}
            <Button
              size="lg"
              variant="outline"
              onClick={scrollToMenu}
              className="border-white/40 bg-white/10 text-white hover:bg-white/20 rounded-full px-8 py-6 text-base font-semibold backdrop-blur-sm transition-all duration-300 hover:scale-105"
            >
              Explore Menu
            </Button>

            {/* Primary Order Online Button */}
            <Button
              size="lg"
              onClick={() => setIsOrderModalOpen(true)}
              className="bg-[#FC8019] hover:bg-[#e06f12] text-white border-0 rounded-full px-8 py-6 text-base font-semibold transition-all duration-300 hover:scale-105 shadow-lg shadow-orange-500/30 gap-2"
            >
              <ShoppingBag className="w-5 h-5" />
              Order Online
            </Button>

            {/* Secondary Button */}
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
                Plot no 9/10, Jule, Solapur
              </span>
              <span className="hidden sm:block w-1.5 h-1.5 rounded-full bg-teal-400/60" />
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-teal-400" />
                Open Daily 11 AM - 11 PM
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

      {/* ORDER ONLINE POPUP MODAL */}
      {isOrderModalOpen && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity">
          <div className="bg-[#1a1a1a] border border-white/10 rounded-3xl w-full max-w-sm p-6 relative shadow-2xl animate-in zoom-in duration-200">
            <button
              onClick={() => setIsOrderModalOpen(false)}
              className="absolute top-4 right-4 p-2 bg-white/5 text-white/60 rounded-full hover:bg-white/10 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6 mt-2">
              <h3 className="text-2xl font-bold text-white">Order Delivery</h3>
              <p className="text-gray-400 text-sm mt-1">Choose your preferred partner</p>
            </div>

            <div className="flex flex-col gap-4">
              <a
                href="https://www.zomato.com/solapur/aroma-solapur-locality/order"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full bg-[#E23744] hover:bg-[#c9303c] text-white py-4 rounded-2xl font-bold text-lg transition-transform hover:scale-[1.02] shadow-lg shadow-red-500/20"
              >
                <span className="text-2xl italic tracking-tighter">zomato</span>
              </a>

              <a
                href="https://www.swiggy.com/city/solapur/aroma-central-solapur-rest1009468?utm_source=GooglePlaceOrder&utm_campaign=GoogleMap&is_retargeting=true&media_source=GooglePlaceOrder"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full bg-[#FC8019] hover:bg-[#e06f12] text-white py-4 rounded-2xl font-bold text-lg transition-transform hover:scale-[1.02] shadow-lg shadow-orange-500/20"
              >
                <span className="text-2xl tracking-tight">SWIGGY</span>
              </a>
            </div>

            <p className="text-center text-xs text-gray-500 mt-6">
              Prices may vary by delivery partner.
            </p>
          </div>
        </div>
      )}
    </>
  )
}