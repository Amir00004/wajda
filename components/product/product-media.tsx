"use client"
import Image from "next/image"
import { Play } from "lucide-react"

const PRODUCT_IMAGES = [
  "/elegant-jacket-front-view.jpg",
  "/elegant-jacket-back-view.jpg",
  "/elegant-jacket-detail.jpg",
  "/elegant-jacket-side-view.jpg",
]

export default function ProductMedia({
  selectedImage,
  onImageSelect,
  onVideoClick,
}: {
  selectedImage: number
  onImageSelect: (index: number) => void
  onVideoClick: () => void
}) {
  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="relative w-full aspect-square bg-muted rounded-lg overflow-hidden">
        <Image src={PRODUCT_IMAGES[selectedImage] || "/placeholder.svg"} alt="Product" fill className="object-cover" />
        {/* Video Button */}
        <button
          onClick={onVideoClick}
          className="absolute bottom-4 right-4 bg-primary hover:bg-accent text-primary-foreground p-3 rounded-full transition-colors"
        >
          <Play size={20} fill="currentColor" />
        </button>
      </div>

      {/* Thumbnail Gallery */}
      <div className="grid grid-cols-4 gap-2">
        {PRODUCT_IMAGES.map((image, index) => (
          <button
            key={index}
            onClick={() => onImageSelect(index)}
            className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
              selectedImage === index ? "border-primary" : "border-border hover:border-muted-foreground"
            }`}
          >
            <Image src={image || "/placeholder.svg"} alt={`Thumbnail ${index + 1}`} fill className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  )
}
