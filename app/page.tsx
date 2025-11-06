"use client"

import { useState } from "react"
import ProductMedia from "@/components/product/product-media"
import ProductInfo from "@/components/product/product-info"
import FeatureColumns from "@/components/product/feature-columns"
import CheckoutForm from "@/components/product/checkout-form"
import ProductDescription from "@/components/product/product-description"
import ReviewsSection from "@/components/product/reviews-section"
import SimilarProducts from "@/components/product/similar-products"
import VideoModal from "@/components/product/video-modal"
import FloatingBuyButton from "@/components/product/floating-buy-button"

export default function ProductPage() {
  const [showVideoModal, setShowVideoModal] = useState(false)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState("M")
  const [selectedColor, setSelectedColor] = useState("brown")
  const [deliveryType, setDeliveryType] = useState("home")

  return (
    <main className="min-h-screen bg-background">
      {/* Product Media & Info Section */}
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <ProductMedia
            selectedImage={selectedImage}
            onImageSelect={setSelectedImage}
            onVideoClick={() => setShowVideoModal(true)}
          />
          <ProductInfo
            quantity={quantity}
            onQuantityChange={setQuantity}
            selectedSize={selectedSize}
            onSizeChange={setSelectedSize}
            selectedColor={selectedColor}
            onColorChange={setSelectedColor}
            showVariations={false}
          />
        </div>
      </div>

      {/* Feature Columns */}
     

      {/* Checkout Form */}
      <CheckoutForm deliveryType={deliveryType} onDeliveryTypeChange={setDeliveryType} />

      <FeatureColumns />

      {/* Product Description */}
      <ProductDescription />

      {/* Reviews Section */}
      <ReviewsSection />

      {/* Similar Products */}
      <SimilarProducts />

      {/* Video Modal */}
      <VideoModal isOpen={showVideoModal} onClose={() => setShowVideoModal(false)} />

      {/* Floating Buy Button */}
      <FloatingBuyButton />
    </main>
  )
}
