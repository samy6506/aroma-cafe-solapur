"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Flame, Star } from "lucide-react"

type MenuCategory = "all" | "soups" | "veg_starters" | "paneer_mushroom" | "corn_starters" | "non_veg"

interface MenuItem {
  name: string
  price: string
  category: MenuCategory
  isBestSeller?: boolean
  image?: string
}

const menuItems: MenuItem[] = [
  // Soups
  { name: "Veg Manchow Soup", price: "₹150", category: "soups", isBestSeller: true, image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80" },
  { name: "Cream of Tomato", price: "₹150", category: "soups", image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400&q=80" },
  { name: "Cream of Broccoli", price: "₹170", category: "soups", image: "https://images.unsplash.com/photo-1604152135912-04a022e23696?w=400&q=80" },
  { name: "Chicken Sweet Corn Soup", price: "₹190", category: "soups", isBestSeller: true, image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400&q=80" },
  { name: "Seafood Chowder", price: "₹200", category: "soups", image: "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=400&q=80" },

  // Veg Starters
  { name: "Peri Peri French Fries", price: "₹175", category: "veg_starters", image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=400&q=80" },
  { name: "Hara Bhara Kebab", price: "₹200", category: "veg_starters", isBestSeller: true, image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80" },
  { name: "Honey Chilli Potato", price: "₹200", category: "veg_starters", image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400&q=80" },
  { name: "Malai Broccoli", price: "₹250", category: "veg_starters", image: "https://images.unsplash.com/photo-1604152135912-04a022e23696?w=400&q=80" },
  { name: "Veg Crispy", price: "₹200", category: "veg_starters", image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80" },

  // Paneer & Mushroom
  { name: "Mushroom Chilli", price: "₹300", category: "paneer_mushroom", image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=400&q=80" },
  { name: "Mushroom Tikka", price: "₹300", category: "paneer_mushroom", isBestSeller: true, image: "https://images.unsplash.com/photo-1599487405270-81594ae8b0c8?w=400&q=80" },
  { name: "Paneer Tikka", price: "₹250", category: "paneer_mushroom", isBestSeller: true, image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80" },
  { name: "Paneer Chilli", price: "₹250", category: "paneer_mushroom", image: "https://images.unsplash.com/photo-1551326844-4df70f78d0e9?w=400&q=80" },
  { name: "Butter Garlic Paneer", price: "₹250", category: "paneer_mushroom", image: "https://images.unsplash.com/photo-1628294895950-9805252327bc?w=400&q=80" },

  // Corn Starters
  { name: "Crispy Corn", price: "₹240", category: "corn_starters", isBestSeller: true, image: "https://images.unsplash.com/photo-1599042614945-8c764e525164?w=400&q=80" },
  { name: "Corn Cheese Balls", price: "₹240", category: "corn_starters", image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400&q=80" },
  { name: "Baby Corn Chilli", price: "₹240", category: "corn_starters", image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80" },
  { name: "Corn Sheekh Kebab", price: "₹240", category: "corn_starters", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80" },

  // Non-Veg Starters
  { name: "Chicken Lollypop", price: "₹320", category: "non_veg", isBestSeller: true, image: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=400&q=80" },
  { name: "Chicken Tikka", price: "₹320", category: "non_veg", image: "https://images.unsplash.com/photo-1599487405270-81594ae8b0c8?w=400&q=80" },
  { name: "Barbeque Chicken Wings", price: "₹320", category: "non_veg", isBestSeller: true, image: "https://images.unsplash.com/photo-1524114664604-cd8133cd67ad?w=400&q=80" },
  { name: "Chicken Afghani", price: "₹320", category: "non_veg", image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80" },
  { name: "Mutton Ghee Roast", price: "₹400", category: "non_veg", image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80" },
  { name: "Chicken 65", price: "₹300", category: "non_veg", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80" },
]

const categories: { key: MenuCategory; label: string }[] = [
  { key: "all", label: "All Items" },
  { key: "soups", label: "Soups" },
  { key: "veg_starters", label: "Veg Starters" },
  { key: "paneer_mushroom", label: "Paneer & Mushroom" },
  { key: "corn_starters", label: "Corn Starters" },
  { key: "non_veg", label: "Non-Veg Starters" },
]

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("all")

  const filteredItems = activeCategory === "all"
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory)

  return (
    <section id="menu" className="py-20 md:py-32 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-primary font-medium tracking-wider uppercase text-sm">Our Menu</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-3 mb-4">
            Taste The Best From The Rest
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Experience our wide range of classic food options brimming with outstanding taste.
            From comforting soups to sizzling tandoori appetizers, every dish is crafted to perfection.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-5 py-2.5 rounded-2xl text-sm font-medium transition-all duration-300 ${activeCategory === cat.key
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                  : "bg-card text-muted-foreground hover:bg-secondary hover:text-secondary-foreground border border-border"
                }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />

                {item.isBestSeller && (
                  <Badge className="absolute top-3 left-3 bg-amber-500 text-white border-0 gap-1">
                    <Flame className="w-3 h-3" />
                    Best Seller
                  </Badge>
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold text-foreground text-lg leading-tight group-hover:text-primary transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-primary font-bold whitespace-nowrap">
                    {item.price}
                  </span>
                </div>

                <div className="flex items-center gap-1 mt-3 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Price Note */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground text-sm">
            Average price per person: ₹200 - ₹500 • Ask our staff for the chef's special recommendations!
          </p>
        </div>
      </div>
    </section>
  )
}