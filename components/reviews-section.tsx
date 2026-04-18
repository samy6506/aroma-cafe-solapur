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
    name: "Rahul Kshirsagar",
    rating: 5,
    text: "Wonderful food and a wonderful experience! Aroma truly makes our birthdays memorable every time. A special thanks to the team for managing everything so smoothly. Highly recommended!",
    highlight: "Memorable Experience",
    date: "4 months ago"
  },
  {
    name: "Aakash Kulkarni",
    rating: 5,
    text: "This place is one of the best dining restaurant in Solapur. It has a dedicated children's play area and best ambience due to roof top. A party hall on the top floor is one of another good arrangements.",
    highlight: "Best Dining Restaurant",
    date: "5 months ago"
  },
  {
    name: "saima shareef",
    rating: 4,
    text: "Authentic taste and delicious food.... Serving portions are satisfactory, unlike small portions as we find at many high end restaurants usually... For Vegetarians it's a good place to go.",
    highlight: "Highly recommend for vegetarians",
    date: "5 months ago"
  },
  {
    name: "Aditya Sarkar",
    rating: 5,
    text: "Nice experience. The food we ordered were very tasty and delicious. The atmosphere and ambiance were great. We took some photos. It’s a must visit restaurant whenever you’re in Solapur.",
    highlight: "Food: 5/5 | Atmosphere: 5/5",
    date: "1 year ago"
  },
  {
    name: "Niraj Mehta",
    rating: 5,
    text: "Beautiful terrace restaurant.. menu is good and covers most of the authentic dishes. Food tastes aromatic as the name suggests! Great seating at multiple zones! A must visit restaurant for good quality of food in solapur !!!",
    highlight: "Beautiful Terrace",
    date: "3 years ago"
  },
  {
    name: "Amitkumar Bachuwar",
    rating: 5,
    text: "This is a great opportunity for all Solapurkar to experience Fine Dinning. Ambience : Excellent, lots of space to spend quality time with Family and Friends. Food : Good, as most the dishes that I have tasted are Veg.",
    highlight: "Fine Dining Experience",
    date: "3 years ago"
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
              <span className="font-bold text-foreground text-lg">4.3</span>
              <span className="text-muted-foreground">• 1,781 reviews</span>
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