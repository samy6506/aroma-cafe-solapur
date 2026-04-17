"use client"

import { Star, Quote } from "lucide-react"

interface Review {
  name: string
  rating: number
  text: string
  highlight?: string
  date: string
  avatar?: string
}

const reviews: Review[] = [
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
  return (
    <section className="py-20 md:py-32 px-4 bg-secondary/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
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

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl p-6 border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 relative"
            >
              {/* Quote icon */}
              <Quote className="absolute top-4 right-4 w-8 h-8 text-primary/10 group-hover:text-primary/20 transition-colors" />
              
              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-teal-400 flex items-center justify-center text-white font-bold text-lg">
                  {review.name.charAt(0)}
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
    </section>
  )
}
