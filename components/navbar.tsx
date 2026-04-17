"use client"

import { useState } from "react"
import { Menu, X, Phone, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Visit", href: "#visit" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false)

  const scrollToSection = (href: string) => {
    setIsOpen(false)
    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" })
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
    }
  }

  const openOrderMenu = () => {
    setIsOrderModalOpen(true)
    setIsOpen(false) // Closes mobile menu if open
  }

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-md border-b border-white/10 transition-all duration-300">
        <div className="w-full px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button
              onClick={() => scrollToSection("#")}
              className="relative z-10"
            >
              <img
                src="/logo1.png"
                alt="Catena Coffee Logo"
                className="h-10 md:h-12 w-auto object-contain hover:scale-105 transition-transform duration-300 brightness-0 invert"
              />
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.href)}
                  className="text-sm font-medium text-white/90 uppercase tracking-wider hover:text-teal-400 transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Desktop CTA Buttons */}
            <div className="hidden md:flex items-center gap-3">
              <Button
                size="sm"
                className="bg-teal-500/20 hover:bg-teal-500 text-white border border-teal-400/50 rounded-full gap-2 transition-all duration-300"
                asChild
              >
                <a href="tel:09561272732">
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
              </Button>

              <Button
                size="sm"
                onClick={openOrderMenu}
                className="bg-teal-500 hover:bg-teal-400 text-white rounded-full gap-2 transition-all duration-300 shadow-lg shadow-teal-500/20"
              >
                <ShoppingBag className="w-4 h-4" />
                Order Online
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-xl text-white hover:bg-white/10 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden absolute top-full left-0 right-0 bg-black/80 backdrop-blur-xl border-b border-white/10 transition-all duration-300 ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"
            }`}
        >
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="block w-full text-left py-3 text-white/90 font-medium hover:text-teal-400 transition-colors uppercase tracking-wide border-b border-white/5"
              >
                {link.label}
              </button>
            ))}

            <div className="flex flex-col gap-3 mt-6">
              <Button
                className="w-full bg-teal-500/20 hover:bg-teal-500 text-white border border-teal-400/50 rounded-full gap-2"
                asChild
              >
                <a href="tel:09561272732">
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
              </Button>

              <Button
                onClick={openOrderMenu}
                className="w-full bg-teal-500 hover:bg-teal-400 text-white rounded-full gap-2 shadow-lg shadow-teal-500/20"
              >
                <ShoppingBag className="w-4 h-4" />
                Order Online
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* ORDER ONLINE POPUP MODAL */}
      {isOrderModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity">
          {/* Modal Box - NOW DARK THEMED */}
          <div className="bg-[#1a1a1a] border border-white/10 rounded-3xl w-full max-w-sm p-6 relative shadow-2xl animate-in zoom-in duration-200">
            {/* Close Button - Dark Theme */}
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
              {/* Zomato Button */}
              <a
                href="https://www.zomato.com/solapur/catena-coffee-solapur-locality/order"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full bg-[#E23744] hover:bg-[#c9303c] text-white py-4 rounded-2xl font-bold text-lg transition-transform hover:scale-[1.02] shadow-lg shadow-red-500/20"
              >
                <span className="text-2xl italic tracking-tighter">zomato</span>
              </a>

              {/* Swiggy Button */}
              <a
                href="https://www.swiggy.com/city/solapur/catena-coffee-budhavar-peth-central-solapur-rest828605"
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