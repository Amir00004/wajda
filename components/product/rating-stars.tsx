import { Star } from "lucide-react"

export default function RatingStars({ rating, size = 16 }: { rating: number; size?: number }) {
  const fullStars = Math.floor(rating)
  const hasHalfStar = rating % 1 !== 0

  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={size}
          className={`${
            i < fullStars
              ? "fill-accent text-accent"
              : i === fullStars && hasHalfStar
                ? "fill-accent text-accent"
                : "text-muted"
          }`}
        />
      ))}
    </div>
  )
}
