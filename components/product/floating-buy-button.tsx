"use client"

import { useEffect, useState } from "react"
import { ShoppingBag } from "lucide-react"

export default function FloatingBuyButton() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Find both buttons
    const buyNowButton = document.getElementById("buy-now-main-btn")
    const checkoutButton = document.getElementById("checkout-submit-btn")
    
    if (!buyNowButton && !checkoutButton) return

    let buyNowVisible = false
    let checkoutVisible = false

    const updateVisibility = () => {
      // Show floating button if NEITHER main button is visible
      setIsVisible(!buyNowVisible && !checkoutVisible)
    }

    const observerOptions = {
      threshold: 0.1,
      rootMargin: "-100px 0px",
    }

    const buyNowObserver = buyNowButton
      ? new IntersectionObserver((entries) => {
          buyNowVisible = entries[0].isIntersecting
          updateVisibility()
        }, observerOptions)
      : null

    const checkoutObserver = checkoutButton
      ? new IntersectionObserver((entries) => {
          checkoutVisible = entries[0].isIntersecting
          updateVisibility()
        }, observerOptions)
      : null

    if (buyNowButton && buyNowObserver) {
      buyNowObserver.observe(buyNowButton)
    }

    if (checkoutButton && checkoutObserver) {
      checkoutObserver.observe(checkoutButton)
    }

    return () => {
      buyNowObserver?.disconnect()
      checkoutObserver?.disconnect()
    }
  }, [])

  const handleClick = () => {
    // Try to scroll to checkout button first, then buy now button
    const checkoutButton = document.getElementById("checkout-submit-btn")
    const buyNowButton = document.getElementById("buy-now-main-btn")
    
    if (checkoutButton) {
      checkoutButton.scrollIntoView({ behavior: "smooth", block: "center" })
      setTimeout(() => {
        checkoutButton.focus()
      }, 500)
    } else if (buyNowButton) {
      buyNowButton.scrollIntoView({ behavior: "smooth", block: "center" })
      setTimeout(() => {
        buyNowButton.focus()
      }, 500)
    }
  }

  return (
    <button
      onClick={handleClick}
      className={`fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 bg-primary text-primary-foreground px-5 py-3 sm:px-6 sm:py-4 rounded-full font-bold text-base sm:text-lg shadow-2xl hover:bg-primary/90 active:scale-95 transition-all duration-300 flex items-center gap-2 max-w-[calc(100vw-2rem)] ${
        isVisible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-4 pointer-events-none"
      }`}
      aria-label="اشتر الآن"
      dir="rtl"
    >
      <ShoppingBag className="size-4 sm:size-5" />
      <span className="whitespace-nowrap">إشتر الآن</span>
    </button>
  )
}
