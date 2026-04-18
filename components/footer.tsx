"use client"

import { MapPin, Phone, Clock, Instagram, Facebook, Heart, Code2 } from "lucide-react"
import { Button } from "@/components/ui/button"

const hours = [
  { day: "Monday", time: "11 AM – 11 PM" },
  { day: "Tuesday", time: "11 AM – 11 PM" },
  { day: "Wednesday", time: "11 AM – 11 PM" },
  { day: "Thursday", time: "11 AM – 11 PM" },
  { day: "Friday", time: "11 AM – 11 PM" },
  { day: "Saturday", time: "11 AM – 11 PM" },
  { day: "Sunday", time: "11 AM – 11 PM" },
]

export function Footer() {
  const currentDay = new Date().toLocaleDateString('en-US', { weekday: 'long' })

  return (
    <footer id="visit" className="relative overflow-hidden">
      {/* Map/Background Section */}
      <div className="relative">
        <div className="absolute inset-0">
          <img
            src="/aroma-4.webp"
            alt="Aroma Cafe rooftop evening view"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background/80" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-20 md:py-32">
          {/* Header */}
          <div className="text-center mb-16">
            <span className="text-primary font-medium tracking-wider uppercase text-sm">Visit Us</span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-3 mb-4">
              Come Say Hello
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We're waiting to serve you the perfect classic dishes and create unforgettable moments.
            </p>
          </div>

          {/* Info Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {/* Location Card */}
            <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <MapPin className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-foreground mb-3">Location</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Plot no 9/10, Jule, <br />
                Solapur, Maharashtra 413004
              </p>
              <Button
                variant="outline"
                className="rounded-xl border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                asChild
              >
                <a
                  href="https://www.google.com/maps?gs_lcrp=EgZjaHJvbWUqBggAEEUYOzIGCAAQRRg7MgoIARAAGIAEGKIEMgoIAhAAGKIEGIkFMgoIAxAAGIAEGKIEMgcIBBAAGO8FMgoIBRAAGIAEGKIE0gEIMTgwN2owajeoAgCwAgA&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KTnO4FcD2sU7MZCz9KShVbZ6&daddr=Plot+no+9/10,+Jule,+Solapur,+Maharashtra+413004"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Directions
                </a>
              </Button>
            </div>

            {/* Hours Card */}
            <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Clock className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-foreground mb-3">Hours</h3>
              <div className="space-y-2">
                {hours.map((item) => (
                  <div
                    key={item.day}
                    className={`flex justify-between text-sm ${item.day === currentDay
                      ? "text-primary font-semibold"
                      : "text-muted-foreground"
                      }`}
                  >
                    <span>{item.day}</span>
                    <span>{item.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Card */}
            <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Phone className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-foreground mb-3">Contact</h3>
              <p className="text-muted-foreground mb-4">
                Have a question or want to reserve a table? Give us a call!
              </p>
              <a
                href="tel:07720914040"
                className="text-2xl font-bold text-foreground hover:text-primary transition-colors"
              >
                077209 14040
              </a>

              <div className="flex gap-3 mt-6">
                <a
                  href="https://instagram.com/aromacafesolapur"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://www.facebook.com/aromarestobar/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar with Developer Watermark */}
      <div className="bg-foreground/95 text-background">
        <div className="max-w-7xl mx-auto px-4 py-2">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4">

            {/* Left: Logo */}
            <div className="flex items-center gap-3">
              <img
                src="/logo1.png"
                alt="Aroma Cafe Logo"
                className="h-24 md:h-28 w-auto object-contain brightness-0 invert hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Center: Copyright */}
            <p className="text-background/60 text-sm text-center">
              © {new Date().getFullYear()} Aroma Cafe. All rights reserved.
            </p>

            {/* Right: Your Watermark */}
            <div className="flex items-center gap-2 text-background/60 text-sm">
              <Code2 className="w-4 h-4 text-teal-400" />
              <span>Developed by</span>
              <a
                href="https://github.com/samyakg06"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white hover:text-teal-400 transition-colors duration-300 decoration-teal-400/30 hover:underline underline-offset-4"
              >
                Samyak Gaikwad
              </a>
            </div>

          </div>
        </div>
      </div>
    </footer>
  )
}