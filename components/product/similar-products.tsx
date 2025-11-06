import Image from "next/image"
import RatingStars from "@/components/product/rating-stars"

const SIMILAR_PRODUCTS = [
  {
    id: 1,
    name: "جاكيت جلد أسود",
    price: 8990,
    originalPrice: 10990,
    rating: 4.5,
    reviews: 156,
    image: "/black-leather-jacket.jpg",
  },
  {
    id: 2,
    name: "جاكيت جلد بني فاتح",
    price: 7990,
    originalPrice: 9990,
    rating: 4.8,
    reviews: 203,
    image: "/tan-leather-jacket.jpg",
  },
  {
    id: 3,
    name: "جاكيت جلد بيج",
    price: 9490,
    originalPrice: 11990,
    rating: 4.3,
    reviews: 98,
    image: "/beige-leather-jacket.jpg",
  },
  {
    id: 4,
    name: "جاكيت جلد بني داكن",
    price: 8790,
    originalPrice: 10990,
    rating: 4.6,
    reviews: 167,
    image: "/dark-brown-leather-jacket.jpg",
  },
]

export default function SimilarProducts() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12 md:py-16 border-t border-border">
      <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">منتجات مشابهة</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {SIMILAR_PRODUCTS.map((product) => (
          <div key={product.id} className="group cursor-pointer">
            {/* Product Image */}
            <div className="relative w-full aspect-square bg-muted rounded-lg overflow-hidden mb-4">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 right-2 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-bold">
                وفّر {(((product.originalPrice - product.price) / product.originalPrice) * 100).toFixed(0)}%
              </div>
            </div>

            {/* Product Info */}
            <h3 className="font-semibold text-foreground text-sm mb-2 line-clamp-2">{product.name}</h3>

            {/* Rating */}
            <div className="flex items-center gap-1 mb-2">
              <RatingStars rating={product.rating} size={14} />
              <span className="text-xs text-muted-foreground">({product.reviews})</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-2">
              <span className="font-bold text-primary">{product.price.toLocaleString("ar-DZ")} دج</span>
              <span className="text-sm text-muted-foreground line-through">
                {product.originalPrice.toLocaleString("ar-DZ")} دج
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
