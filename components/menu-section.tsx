"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Flame, Star } from "lucide-react"

type MenuCategory = "all" | "pizzas" | "pastas" | "sandwiches" | "appetizers" | "momos" | "burgers" | "wraps"

interface MenuItem {
  name: string
  price: string
  category: MenuCategory
  isBestSeller?: boolean
  image?: string
}

const menuItems: MenuItem[] = [
  // Pizzas
  { name: "Margherita Pizza", price: "₹150 / ₹260", category: "pizzas", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80" },
  { name: "Rustica Pizza", price: "₹180 / ₹350", category: "pizzas", isBestSeller: true, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80" },
  { name: "Paneer Makhani Pizza", price: "₹180 / ₹340", category: "pizzas", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80" },
  { name: "Paneer BBQ Pizza", price: "₹170 / ₹300", category: "pizzas", image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400&q=80" },
  { name: "Paneer Tandoori Pizza", price: "₹200 / ₹340", category: "pizzas", image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400&q=80" },
  
  // Pastas
  { name: "Alfredo With Veggies", price: "₹180", category: "pastas", image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400&q=80" },
  { name: "Pomodoro With Veggies", price: "₹180", category: "pastas", image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&q=80" },
  { name: "Creamy Pesto Mac & Cheese", price: "₹220", category: "pastas", image: "https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?w=400&q=80" },
  { name: "Arrabita Pasta", price: "₹200", category: "pastas", image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&q=80" },
  
  // Sandwiches
  { name: "Paneer Makhani Sandwich", price: "₹110", category: "sandwiches", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&q=80" },
  { name: "Cheese Corn Sandwich", price: "₹110", category: "sandwiches", image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/unnamed%20%283%29-PuAweCc8lDlmCxCwckfv4JvWA82zFS.webp" },
  { name: "Chocolate Sandwich", price: "₹130", category: "sandwiches", image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=400&q=80" },
  { name: "Veg Club Sandwich", price: "₹150", category: "sandwiches", image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=400&q=80" },
  { name: "Paneer Tikka Sandwich", price: "₹130", category: "sandwiches", image: "https://images.unsplash.com/photo-1528736235302-52922df5c122?w=400&q=80" },
  { name: "Catena Club Sandwich", price: "₹150", category: "sandwiches", image: "https://images.unsplash.com/photo-1567234669003-dce7a7a88821?w=400&q=80" },
  
  // Appetizers
  { name: "Garlic Bread", price: "₹95", category: "appetizers", image: "https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?w=400&q=80" },
  { name: "Cheese Chilli Toast", price: "₹120", category: "appetizers", image: "https://images.unsplash.com/photo-1506354666786-959d6d497f1a?w=400&q=80" },
  { name: "Catena Fries", price: "₹135", category: "appetizers", isBestSeller: true, image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=400&q=80" },
  { name: "Bakes Fries", price: "₹130", category: "appetizers", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80" },
  { name: "Mexican Nachos", price: "₹170", category: "appetizers", image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400&q=80" },
  { name: "Cheddar Nachos", price: "₹150", category: "appetizers", image: "https://images.unsplash.com/photo-1582169296194-e4d644c48063?w=400&q=80" },
  
  // Momos
  { name: "Paneer Momos", price: "₹125", category: "momos", image: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?w=400&q=80" },
  { name: "Cheese Corn Momo", price: "₹125", category: "momos", image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400&q=80" },
  
  // Burgers
  { name: "American Veggie Burger", price: "₹160", category: "burgers", image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&q=80" },
  { name: "Catena Paneer Zinger Burger", price: "₹185", category: "burgers", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80" },
  { name: "Classic Aloo Tikki Burger", price: "₹150", category: "burgers", image: "https://images.unsplash.com/photo-1550317138-10000687a72b?w=400&q=80" },
  
  // Wraps
  { name: "Falafel Wrap", price: "₹145", category: "wraps", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&q=80" },
  { name: "Paneer Grill Wrap", price: "₹150", category: "wraps", image: "https://images.unsplash.com/photo-1600335895229-6e75511892c8?w=400&q=80" },
  { name: "Veg-Grill Wrap", price: "₹130", category: "wraps", image: "https://images.unsplash.com/photo-1551326844-4df70f78d0e9?w=400&q=80" },
]

const categories: { key: MenuCategory; label: string }[] = [
  { key: "all", label: "All Items" },
  { key: "pizzas", label: "Pizzas" },
  { key: "pastas", label: "Pastas" },
  { key: "sandwiches", label: "Sandwiches" },
  { key: "appetizers", label: "Appetizers" },
  { key: "momos", label: "Momos" },
  { key: "burgers", label: "Burgers" },
  { key: "wraps", label: "Wraps" },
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
            Deliciously Crafted
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            100% Pure Vegetarian cuisine prepared with love. From artisan pizzas to creamy pastas, 
            every dish is crafted to perfection.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-5 py-2.5 rounded-2xl text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.key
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
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                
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
            Average price per person: ₹200 - ₹400 • Pizza prices shown as 6in / 10in
          </p>
        </div>
      </div>
    </section>
  )
}
