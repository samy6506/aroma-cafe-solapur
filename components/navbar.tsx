"use client"

import { useState } from "react"
import { Menu, X, Phone } from "lucide-react"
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

  const scrollToSection = (href: string) => {
    setIsOpen(false)
    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" })
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-md border-b border-white/10 transition-all duration-300">
      <div className="w-full px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo - Increased Size Here */}
          <button onClick={() => scrollToSection("#")} className="relative z-10">
            <img
              src="/logo1.png"
              alt="Aroma Cafe Logo"
              className="h-30 md:h-34 w-auto object-contain hover:scale-105 transition-transform duration-300 brightness-0 invert"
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

          {/* Desktop Call Button - Updated Number */}
          <div className="hidden md:flex items-center">
            <Button
              size="sm"
              className="bg-teal-500/20 hover:bg-teal-500 text-white border border-teal-400/50 rounded-full gap-2 transition-all duration-300"
              asChild
            >
              <a href="tel:07720914040">
                <Phone className="w-4 h-4" />
                Call Now
              </a>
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
        className={`md:hidden absolute top-full left-0 right-0 bg-black/80 backdrop-blur-xl border-b border-white/10 transition-all duration-300 ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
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
          {/* Mobile Call Button - Updated Number */}
          <Button
            className="w-full bg-teal-500 hover:bg-teal-400 text-white rounded-full gap-2 mt-6 shadow-lg shadow-teal-500/20"
            asChild
          >
            <a href="tel:07720914040">
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </Button>
        </div>
      </div>
    </nav>
  )
}