"use client"

import { ShoppingCart, Heart } from "lucide-react"
import RatingStars from "@/components/product/rating-stars"
import VariationSelector from "@/components/product/variation-selector"
import { useState } from "react"
import VariationDrawer from "@/components/product/variation-drawer"
import { useToast } from "@/hooks/use-toast"

export default function ProductInfo({
  quantity,
  onQuantityChange,
  selectedSize,
  onSizeChange,
  selectedColor,
  onColorChange,
  showVariations = true,
}: {
  quantity: number
  onQuantityChange: (qty: number) => void
  selectedSize: string
  onSizeChange: (size: string) => void
  selectedColor: string
  onColorChange: (color: string) => void
  showVariations?: boolean
}) {
  const price = 8990
  const { toast } = useToast()
  const [drawerOpen, setDrawerOpen] = useState(false)

  const handleAddToCartConfirmed = () => {
    toast({ title: "تمت الإضافة إلى السلة", description: "تم تأكيد الخصائص وإضافة المنتج." })
  }

  return (
    <div className="space-y-6">
      {/* Title & Rating */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">جاكيت جلد فاخر</h1>
        <div className="flex items-center gap-2 mb-2">
          <RatingStars rating={4.5} size={18} />
          <span className="text-sm text-muted-foreground">(247 تقييم)</span>
        </div>
        <p className="text-muted-foreground">رمز المنتج: JK-001-BRN</p>
      </div>

      {/* Description */}
      <p className="text-foreground/80 leading-relaxed">
        جاكيت من الجلد الطبيعي الفاخر مع بطانة ناعمة وتصميم عصري. مثالي للاستخدام اليومي والمناسبات الخاصة.
      </p>

      {/* Variations (hidden on main page when showVariations = false) */}
      {showVariations && (
        <div className="space-y-4">
          <VariationSelector
            label="الحجم"
            options={["XS", "S", "M", "L", "XL", "XXL"]}
            selected={selectedSize}
            onChange={onSizeChange}
          />
          <VariationSelector
            label="اللون"
            options={[
              { value: "brown", label: "بني", color: "#8B6F47" },
              { value: "black", label: "أسود", color: "#1a1a1a" },
              { value: "tan", label: "بيج", color: "#D4A574" },
            ]}
            selected={selectedColor}
            onChange={onColorChange}
            isColor
          />
        </div>
      )}

      {/* Price */}
      <div className="border-t border-b border-border py-4">
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold text-primary">{price.toLocaleString("ar-DZ")} دج</span>
          <span className="text-lg text-muted-foreground line-through">
            {(price + 2000).toLocaleString("ar-DZ")} دج
          </span>
        </div>
        <span className="text-sm text-accent font-medium">وفّر 2000 دج (18%)</span>
      </div>

      {/* Quantity Selector */}
      <div className="flex items-center gap-4">
        <span className="text-foreground font-medium">الكمية:</span>
        <div className="flex items-center border border-border rounded-lg">
          <button
            onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
            className="px-4 py-2 text-foreground hover:bg-muted transition-colors"
          >
            −
          </button>
          <span className="px-6 py-2 font-semibold text-foreground">{quantity}</span>
          <button
            onClick={() => onQuantityChange(quantity + 1)}
            className="px-4 py-2 text-foreground hover:bg-muted transition-colors"
          >
            +
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <button onClick={() => setDrawerOpen(true)} className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:bg-accent transition-colors flex items-center justify-center gap-2">
          <ShoppingCart size={20} />
          أضف إلى السلة
        </button>
        <button 
          id="buy-now-main-btn"
          className="w-full border-2 border-primary text-primary py-3 rounded-lg font-semibold hover:bg-primary/10 transition-colors"
        >
          اشتر الآن
        </button>
        <button className="w-full text-muted-foreground py-3 rounded-lg font-semibold hover:bg-muted transition-colors flex items-center justify-center gap-2">
          <Heart size={20} />
          أضف للمفضلة
        </button>
      </div>

      {/* Variation Drawer */}
      <VariationDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        onConfirm={() => handleAddToCartConfirmed()}
      />

      {/* Trust Badges */}
      <div className="bg-muted rounded-lg p-4 space-y-2">
        <p className="text-sm text-foreground/80">✓ منتج أصلي 100%</p>
        <p className="text-sm text-foreground/80">✓ ضمان لمدة سنتين</p>
        <p className="text-sm text-foreground/80">✓ سياسة استرجاع 30 يوم</p>
      </div>
    </div>
  )
}
