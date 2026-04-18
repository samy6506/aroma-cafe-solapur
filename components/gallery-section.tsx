"use client"

const images = [
  {
    src: "/aroma-1.webp",
    alt: "Aroma Cafe's signature floral wall with elegant lighting",
    span: "md:col-span-2 md:row-span-2"
  },
  {
    src: "/aroma-2.webp",
    alt: "Beautiful open-air rooftop seating with comfortable sofas",
    span: ""
  },
  {
    src: "/aroma-3.webp",
    alt: "Cozy bamboo-roof dining area perfect for family gatherings",
    span: ""
  },
  {
    src: "/aroma-4.webp",
    alt: "Evening rooftop ambiance with warm string lights",
    span: "md:col-span-2"
  },
  {
    src: "/aroma-5.webp",
    alt: "Intimate canopy seating with warm, atmospheric lighting",
    span: ""
  },
  {
    src: "/aroma-6.webp",
    alt: "The 'Dark Room' lounge featuring vibrant neon wall art",
    span: ""
  },
]

export function GallerySection() {
  return (
    <section className="py-20 md:py-32 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-primary font-medium tracking-wider uppercase text-sm">Gallery</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-3 mb-4">
            A Visual Feast
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Immerse yourself in our botanical paradise with stunning murals, fairy lights, 
            and picture-perfect moments.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-2xl ${image.span}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover aspect-square transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-sm font-medium">{image.alt}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            Follow us on Instagram{" "}
            <a 
              href="https://instagram.com/aromaterraceresto" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary font-semibold hover:underline"
            >
              @aromaterraceresto
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
