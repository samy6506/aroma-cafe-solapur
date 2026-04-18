"use client"

import { useState } from "react"
import { Flame, Star, Utensils } from "lucide-react"

type MenuCategory = "all" | "soups" | "veg_starters" | "mushroom_corn" | "paneer" | "non_veg"

interface MenuItem {
  name: string
  price: string
  category: MenuCategory
  isBestSeller?: boolean
  isVeg: boolean
}

const menuItems: MenuItem[] = [
  // SOUPS - VEG
  { name: "Cream of Tomato", price: "150", category: "soups", isVeg: true },
  { name: "Lemon Basil Soup", price: "150", category: "soups", isVeg: true },
  { name: "Sweet Corn Soup", price: "150", category: "soups", isVeg: true },
  { name: "Hot N Sour Soup", price: "150", category: "soups", isVeg: true },
  { name: "Manchow Soup", price: "150", category: "soups", isVeg: true, isBestSeller: true },
  { name: "Mushroom Soup", price: "150", category: "soups", isVeg: true },
  { name: "Cream of Veg", price: "150", category: "soups", isVeg: true },
  { name: "Veg Clear Soup", price: "150", category: "soups", isVeg: true },
  { name: "Lemon Coriander Soup", price: "150", category: "soups", isVeg: true },
  { name: "Cream of Broccoli", price: "170", category: "soups", isVeg: true },

  // SOUPS - NON VEG
  { name: "Egg Drop Soup", price: "170", category: "soups", isVeg: false },
  { name: "Cream of Chicken", price: "170", category: "soups", isVeg: false },
  { name: "Chicken Clear Soup", price: "170", category: "soups", isVeg: false },
  { name: "Chicken Manchow", price: "170", category: "soups", isVeg: false, isBestSeller: true },
  { name: "Chicken Hot N Sour", price: "180", category: "soups", isVeg: false },
  { name: "Chicken Sweet Corn Soup", price: "190", category: "soups", isVeg: false },
  { name: "Seafood Chowder", price: "200", category: "soups", isVeg: false },

  // VEG STARTERS
  { name: "Peanuts (Plain/Fry)", price: "30/50", category: "veg_starters", isVeg: true },
  { name: "Masala Papad", price: "80", category: "veg_starters", isVeg: true },
  { name: "French Fries", price: "140", category: "veg_starters", isVeg: true },
  { name: "Peri Peri French Fries", price: "175", category: "veg_starters", isVeg: true },
  { name: "Veg Manchurian", price: "200", category: "veg_starters", isVeg: true },
  { name: "Hara Bhara Kebab", price: "200", category: "veg_starters", isVeg: true, isBestSeller: true },
  { name: "Honey Chilli Potato", price: "200", category: "veg_starters", isVeg: true },
  { name: "Veg Crispy", price: "200", category: "veg_starters", isVeg: true, isBestSeller: true },
  { name: "Tandoori Gobi", price: "200", category: "veg_starters", isVeg: true },
  { name: "Malai Broccoli", price: "250", category: "veg_starters", isVeg: true },

  // MUSHROOM & CORN
  { name: "Mushroom Chilli", price: "300", category: "mushroom_corn", isVeg: true },
  { name: "Mushroom Tikka", price: "300", category: "mushroom_corn", isVeg: true, isBestSeller: true },
  { name: "Thai Mushroom", price: "300", category: "mushroom_corn", isVeg: true },
  { name: "Corn Cheese Toast", price: "200", category: "mushroom_corn", isVeg: true },
  { name: "Corn Sheekh Kebab", price: "240", category: "mushroom_corn", isVeg: true },
  { name: "Crispy Corn", price: "240", category: "mushroom_corn", isVeg: true, isBestSeller: true },
  { name: "Baby Corn Chilli", price: "240", category: "mushroom_corn", isVeg: true },
  { name: "Corn Cheese Balls", price: "240", category: "mushroom_corn", isVeg: true },

  // PANEER SPECIALS
  { name: "Paneer Chilli", price: "250", category: "paneer", isVeg: true },
  { name: "Paneer Tikka", price: "250", category: "paneer", isVeg: true, isBestSeller: true },
  { name: "Paneer Pahadi", price: "250", category: "paneer", isVeg: true },
  { name: "Lasooni Paneer Tikka", price: "250", category: "paneer", isVeg: true },
  { name: "Malai Paneer Tikka", price: "250", category: "paneer", isVeg: true },
  { name: "Butter Garlic Paneer", price: "250", category: "paneer", isVeg: true },
  { name: "Bahu Rang Paneer Tikka", price: "250", category: "paneer", isVeg: true },

  // NON-VEG APPETIZERS
  { name: "Chicken 65", price: "300", category: "non_veg", isVeg: false },
  { name: "Chicken Tikka", price: "320", category: "non_veg", isVeg: false, isBestSeller: true },
  { name: "Chicken Chilli", price: "320", category: "non_veg", isVeg: false },
  { name: "Barbeque Chicken Wings", price: "320", category: "non_veg", isVeg: false, isBestSeller: true },
  { name: "Chicken Lollypop", price: "320", category: "non_veg", isVeg: false, isBestSeller: true },
  { name: "Chicken Sheekh Kebab", price: "320", category: "non_veg", isVeg: false },
  { name: "Chicken Peri Peri Tikka", price: "320", category: "non_veg", isVeg: false },
  { name: "Chicken Afghani", price: "320", category: "non_veg", isVeg: false },
  { name: "Mutton Sheekh Kebab", price: "400", category: "non_veg", isVeg: false },
  { name: "Mutton Ghee Roast", price: "400", category: "non_veg", isVeg: false, isBestSeller: true },
]

const categories: { key: MenuCategory; label: string }[] = [
  { key: "all", label: "Full Menu" },
  { key: "soups", label: "Soups" },
  { key: "veg_starters", label: "Veg Starters" },
  { key: "mushroom_corn", label: "Mushroom & Corn" },
  { key: "paneer", label: "Paneer" },
  { key: "non_veg", label: "Non-Veg" },
]

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("all")

  const filteredItems = activeCategory === "all"
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory)

  return (
    <section id="menu" className="py-20 bg-[#0a0a0a] text-white">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Taste The <span className="text-orange-500">Best</span> From The Rest
          </h2>
          <div className="h-1 w-20 bg-teal-500 rounded-full mb-6" />
          <p className="text-gray-400 font-light">
            Solapur's favorite multi-cuisine experience.
          </p>
        </div>

        {/* Category Navbar */}
        <div className="flex overflow-x-auto gap-2 pb-8 no-scrollbar sticky top-20 z-30 bg-[#0a0a0a]/80 backdrop-blur-md -mx-2 px-2">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`whitespace-nowrap px-5 py-2 rounded-full text-xs font-bold transition-all border ${activeCategory === cat.key
                  ? "bg-white text-black border-white"
                  : "bg-transparent border-white/20 text-gray-400 hover:border-white"
                }`}
            >
              {cat.label.toUpperCase()}
            </button>
          ))}
        </div>

        {/* List Items */}
        <div className="space-y-1">
          {filteredItems.map((item, index) => (
            <div
              key={index}
              className="group flex items-center justify-between py-4 border-b border-white/5 hover:bg-white/[0.02] transition-colors px-2 -mx-2 rounded-xl"
            >
              <div className="flex items-center gap-4 flex-1">
                {/* Minimal Indicator */}
                <div className={`w-3 h-3 rounded-full border ${item.isVeg ? 'border-green-600' : 'border-red-600'} flex items-center justify-center shrink-0`}>
                  <div className={`w-1 h-1 rounded-full ${item.isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
                </div>

                <div className="flex flex-col">
                  <h3 className="text-lg font-medium group-hover:text-teal-400 transition-colors flex items-center gap-2">
                    {item.name}
                    {item.isBestSeller && <Flame className="w-3 h-3 text-orange-500" />}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <span className="text-xl font-light tracking-tighter">
                  <span className="text-teal-500 text-sm mr-1">₹</span>
                  {item.price}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-16 text-center text-[10px] text-gray-600 uppercase tracking-[0.2em] flex items-center justify-center gap-3">
          <div className="h-px w-8 bg-white/10" />
          Aroma Quality Assurance
          <div className="h-px w-8 bg-white/10" />
        </div>
      </div>
    </section>
  )
} 