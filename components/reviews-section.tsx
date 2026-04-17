"use client"

import { useState } from "react"
import { Star, Quote, Send } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Review {
  name: string
  rating: number
  text: string
  highlight?: string
  date: string
  avatar?: string
}

const initialReviews: Review[] = [
  {
    name: "Lokesh Upadhye",
    rating: 5,
    text: "When I first entered this cafe, the calming green effect of the turquoise interior really caught my eye. The wall art was not only soothing, but the pastel colours gave off an oddly satisfying effect. I highly recommend visitors to try 'Catena fries' as they were exotically topped with varied sauces.",
    highlight: "Overall a 9/10 experience",
    date: "2 years ago"
  },
  {
    name: "Raghavendra Tadwalkar",
    rating: 5,
    text: "Excellent quality food. Ambience is very good. Cost is reasonable, quality and quantity wise it's OK.",
    highlight: "Food: 5/5 | Atmosphere: 5/5",
    date: "4 months ago"
  },
  {
    name: "Aarati Kavalgi",
    rating: 5,
    text: "Awesome ambience... Enchantingly Delicious food... A city view worth not to miss... Perfect hangout place with your gang!",
    highlight: "Perfect hangout place",
    date: "2 years ago"
  },
  {
    name: "CA Raviraj Deshmukh",
    rating: 5,
    text: "Best cafe right in the middle of the city. Great ambiance with good quality food. Must visit.",
    highlight: "Best cafe in the city",
    date: "2 years ago"
  },
  {
    name: "Akash Surve",
    rating: 4,
    text: "Good café in Solapur! Feel good food. Hot chocolate was very nice. Good atmosphere! RECOMMENDED for friends, family, everyone! It's Pure Vegetarian and placed on terrace of Hotel Orient Elite!",
    highlight: "Highly recommend for vegetarians",
    date: "2 years ago"
  },
  {
    name: "Crimson Brat",
    rating: 5,
    text: "Crazy spot for hangout with friends and also the food, so good that you would visit again and again!",
    highlight: "You would visit again and again",
    date: "6 months ago"
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < rating ? "fill-amber-400 text-amber-400" : "fill-muted text-muted"}`}
        />
      ))}
    </div>
  )
}

export function ReviewsSection() {
  // Setup State for the Live Demo
  const [reviews, setReviews] = useState(initialReviews)
  const [newName, setNewName] = useState("")
  const [newText, setNewText] = useState("")
  const [newRating, setNewRating] = useState(5)

  // Handle Form Submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newName.trim() || !newText.trim()) return

    const newReviewObj: Review = {
      name: newName,
      rating: newRating,
      text: newText,
      date: "Just now",
      highlight: "New Review",
    }

    // Add new review to the top of the array
    setReviews([newReviewObj, ...reviews])

    // Clear form
    setNewName("")
    setNewText("")
    setNewRating(5)
  }

  return (
    <section id="reviews" className="py-20 md:py-32 px-4 bg-secondary/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-medium tracking-wider uppercase text-sm">Reviews</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-3 mb-4">
            Loved by Solapur
          </h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="flex items-center gap-2 bg-card rounded-2xl px-6 py-3 border border-border">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-5 h-5 ${i < 4 ? "fill-amber-400 text-amber-400" : "fill-amber-400/50 text-amber-400/50"}`} />
                ))}
              </div>
              <span className="font-bold text-foreground text-lg">4.2</span>
              <span className="text-muted-foreground">• 176 reviews</span>
            </div>
          </div>
        </div>

        {/* Layout Grid: Form on Left, Reviews on Right */}
        <div className="grid lg:grid-cols-3 gap-8">

          {/* Write a Review Form */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-3xl p-6 border border-border shadow-lg sticky top-24">
              <h3 className="text-xl font-bold text-foreground mb-6">Write a Review</h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Star Selector */}
                <div>
                  <label className="block text-sm font-medium text-foreground/80 mb-2">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewRating(star)}
                        className="focus:outline-none transition-transform hover:scale-110"
                      >
                        <Star className={`w-7 h-7 ${star <= newRating ? "fill-amber-400 text-amber-400" : "fill-muted text-muted"}`} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name Input */}
                <div>
                  <label className="block text-sm font-medium text-foreground/80 mb-1">Your Name</label>
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-foreground"
                    required
                  />
                </div>

                {/* Review Text Input */}
                <div>
                  <label className="block text-sm font-medium text-foreground/80 mb-1">Your Experience</label>
                  <textarea
                    value={newText}
                    onChange={(e) => setNewText(e.target.value)}
                    placeholder="Tell us what you loved..."
                    rows={4}
                    className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none text-foreground"
                    required
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl py-6 gap-2 text-md"
                >
                  <Send className="w-4 h-4" />
                  Post Review
                </Button>
              </form>
            </div>
          </div>

          {/* Reviews List */}
          <div className="lg:col-span-2">
            <div className="grid md:grid-cols-2 gap-6 h-[700px] overflow-y-auto pr-2 pb-10" style={{ scrollbarWidth: "thin" }}>
              {reviews.map((review, index) => (
                <div
                  key={index}
                  className="group bg-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 relative h-fit animate-in fade-in slide-in-from-bottom-4"
                >
                  {/* Quote icon */}
                  <Quote className="absolute top-4 right-4 w-8 h-8 text-primary/10 group-hover:text-primary/20 transition-colors" />

                  {/* Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-teal-400 flex items-center justify-center text-white font-bold text-lg">
                      {review.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{review.name}</h4>
                      <p className="text-sm text-muted-foreground">{review.date}</p>
                    </div>
                  </div>

                  {/* Rating */}
                  <StarRating rating={review.rating} />

                  {/* Review Text */}
                  <p className="mt-4 text-foreground/80 leading-relaxed text-sm">
                    {review.text}
                  </p>

                  {/* Highlight */}
                  {review.highlight && (
                    <div className="mt-4 inline-block px-3 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-xl">
                      {review.highlight}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}