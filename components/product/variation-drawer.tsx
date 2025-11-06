"use client"

import { useState, useMemo } from "react"
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerFooter } from "@/components/ui/drawer"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useIsMobile } from "@/components/ui/use-mobile"
import Image from "next/image"
import { useToast } from "@/hooks/use-toast"
import { Spinner } from "@/components/ui/spinner"


type VariationSelection = {
  color?: string
  size?: string
  pattern?: string
}

export default function VariationDrawer({
  open,
  onOpenChange,
  onConfirm,
  initial,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: (selected: Required<VariationSelection>) => void
  initial?: VariationSelection
}) {
  const isMobile = useIsMobile()

  // Mock options to match checkout form
  const colorOptions = useMemo(() => [
    { key: "purple", className: "bg-fuchsia-500" },
    { key: "blue", className: "bg-sky-500" },
    { key: "green", className: "bg-emerald-500" },
    { key: "orange", className: "bg-orange-400" },
    { key: "pink", className: "bg-pink-500" },
  ], [])

  const sizeOptions = ["S", "M", "L", "XL"]
  const patternOptions = ["سادة", "مخملي", "مزخرف"]

  const [color, setColor] = useState<string | undefined>(initial?.color)
  const [size, setSize] = useState<string | undefined>(initial?.size)
  const [pattern, setPattern] = useState<string | undefined>(initial?.pattern)

  const [errors, setErrors] = useState<{ color?: string; size?: string; pattern?: string }>({})
  const [checkoutOpen, setCheckoutOpen] = useState(false)

  // Mini checkout form state
  const WILAYAS = ["الجزائر", "وهران", "قسنطينة", "باتنة", "سطيف", "تيزي وزو", "بجاية", "عنابة", "برج بوعريريج", "الشلف"]
  const BALADIAS: Record<string, string[]> = {
    "الجزائر": ["El Biar", "Ben Aknoun", "Hydra", "Bab Ezzouar", "Birkhadem"],
    "وهران": ["Oran", "Es Senia", "Bir El Djir", "Ain Turk"],
    "قسنطينة": ["El Khroub", "Ain Abid", "Ibn Ziad"],
    "باتنة": ["Batna", "Ain Touta", "Timgad"],
    "سطيف": ["Setif", "El Eulma", "Ain Oulmene"],
    "تيزي وزو": ["Tizi Ouzou", "Azazga", "Draa Ben Khedda"],
    "بجاية": ["Bejaia", "Akbou", "Tichy"],
    "عنابة": ["Annaba", "El Hadjar", "Berrahal"],
    "برج بوعريريج": ["BBA", "Ras El Oued", "El M'hir"],
    "الشلف": ["Chlef", "Ouled Fares", "Tenes"],
  }
  const [fullName, setFullName] = useState("")
  const [phone, setPhone] = useState("")
  const [wilaya, setWilaya] = useState(WILAYAS[0])
  const [baladia, setBaladia] = useState(BALADIAS[WILAYAS[0]][0])
  const [formErrors, setFormErrors] = useState<{ fullName?: string; phone?: string }>({})

  // Mock cart state (replace with real cart if available)
  const [cartItems, setCartItems] = useState<Array<{
    id: string
    name: string
    image: string
    price: number
    qty: number
    variations?: { color?: string; size?: string; pattern?: string }
  }>>([
    {
      id: "1",
      name: "جاكيت جلد فاخر",
      image: "/elegant-jacket-front-view.jpg",
      price: 8990,
      qty: 1,
      variations: { color: "بني", size: "L", pattern: "سادة" },
    },
  ])

  const increaseQty = (id: string) => {
    setCartItems((items) => items.map((it) => it.id === id ? { ...it, qty: it.qty + 1 } : it))
  }
  const decreaseQty = (id: string) => {
    setCartItems((items) => items.map((it) => it.id === id ? { ...it, qty: Math.max(1, it.qty - 1) } : it))
  }

  const [shipping, setShipping] = useState<"home" | "pickup" | undefined>(undefined)
  const productsTotal = useMemo(() => cartItems.reduce((sum, it) => sum + it.price * it.qty, 0), [cartItems])
  const deliveryFees = shipping === "home" ? 750 : 0
  const grandTotal = productsTotal + deliveryFees
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleConfirm = () => {
    const nextErrors: { color?: string; size?: string; pattern?: string } = {}
    if (!color) nextErrors.color = "الرجاء اختيار اللون"
    if (!size) nextErrors.size = "الرجاء اختيار المقاس"
    if (!pattern) nextErrors.pattern = "الرجاء اختيار النقش"
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    onOpenChange(false)
    onConfirm({ color: color!, size: size!, pattern: pattern! })
  }

  const handleBuyNow = () => {
    const nextErrors: { color?: string; size?: string; pattern?: string } = {}
    if (!color) nextErrors.color = "الرجاء اختيار اللون"
    if (!size) nextErrors.size = "الرجاء اختيار المقاس"
    if (!pattern) nextErrors.pattern = "الرجاء اختيار النقش"
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    setCheckoutOpen(true)
  }

  const handleMiniCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs: { fullName?: string; phone?: string } = {}
    if (!fullName.trim()) errs.fullName = "الرجاء إدخال الإسم الكامل"
    if (!phone.trim()) errs.phone = "الرجاء إدخال رقم الهاتف"
    setFormErrors(errs)
    if (Object.keys(errs).length > 0) return
    if (!shipping) return
    if (cartItems.length === 0) return
    setIsSubmitting(true)
    setTimeout(() => {
      // Mock submit for full cart
      // eslint-disable-next-line no-console
      console.log("Order:", {
        fullName,
        phone,
        wilaya,
        baladia,
        shipping,
        items: cartItems,
        totals: { productsTotal, deliveryFees, grandTotal },
      })
      setIsSubmitting(false)
      setCartItems([])
      setCheckoutOpen(false)
      onOpenChange(false)
      toast({ title: "تم إرسال الطلب بنجاح" })
    }, 800)
  }

  return (
    <Drawer open={open} onOpenChange={onOpenChange} direction={isMobile ? "bottom" : "right"}>
      <DrawerContent
        dir="rtl"
        className={
          isMobile
            ? "max-h-[70vh]"
            : "sm:max-w-[40vw] md:max-w-[35vw]"
        }
      >
        <div className="p-4 sm:p-6">
          <DrawerHeader className="p-0">
            <DrawerTitle className="text-xl font-bold">إختر خصائص المنتج</DrawerTitle>
          </DrawerHeader>

          <div className="mt-6 space-y-6">
            {/* Color */}
            <div>
              <label className="block text-foreground font-medium mb-3">اللون</label>
              <div className="flex items-center gap-3">
                {colorOptions.map(({ key, className }) => (
                  <button
                    key={key}
                    onClick={() => setColor(key)}
                    className={`size-8 rounded-full border shadow-sm transition-all hover:scale-105 ${className} ${color === key ? "ring-2 ring-offset-2 ring-primary" : "ring-0"}`}
                    aria-label={key}
                  />
                ))}
              </div>
              {errors.color && (
                <p className="mt-2 text-xs text-destructive">{errors.color}</p>
              )}
            </div>

            {/* Size */}
            <div>
              <label className="block text-foreground font-medium mb-3">المقاس</label>
              <div className="flex flex-wrap items-center gap-2">
                {sizeOptions.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`px-3 py-1.5 rounded-lg border transition-all text-sm ${size === s ? "bg-primary text-primary-foreground ring-2 ring-primary/30" : "bg-background hover:bg-muted"}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {errors.size && (
                <p className="mt-2 text-xs text-destructive">{errors.size}</p>
              )}
            </div>

            {/* Pattern */}
            <div>
              <label className="block text-foreground font-medium mb-3">النقش</label>
              <div className="flex flex-wrap items-center gap-2">
                {patternOptions.map((p) => (
                  <button
                    key={p}
                    onClick={() => setPattern(p)}
                    className={`px-3 py-1.5 rounded-lg border transition-all text-sm ${pattern === p ? "bg-primary text-primary-foreground ring-2 ring-primary/30" : "bg-background hover:bg-muted"}`}
                  >
                    {p}
                  </button>
                ))}
              </div>
              {errors.pattern && (
                <p className="mt-2 text-xs text-destructive">{errors.pattern}</p>
              )}
            </div>
          </div>

          <DrawerFooter className="p-0 mt-8 border-t pt-4 bg-background">
            <div className="flex flex-col md:flex-row gap-3">
              <button
                onClick={handleConfirm}
                className="w-full md:w-1/2 py-3.5 rounded-xl font-bold text-base border-2 border-primary text-primary hover:bg-primary/10 transition-all"
              >
                أضف إلى السلة
              </button>
              <button
                onClick={handleBuyNow}
                className="w-full md:w-1/2 py-3.5 rounded-xl font-bold text-base shadow-md hover:shadow-lg transition-all active:scale-[0.99] bg-gradient-to-l from-[#6C3BFF] to-[#3B82F6] text-white"
              >
                شراء الآن
              </button>
            </div>
          </DrawerFooter>
        </div>
      </DrawerContent>
      {/* Full Checkout Drawer (#2) */}
      <Drawer open={checkoutOpen} onOpenChange={setCheckoutOpen} direction={isMobile ? "bottom" : "right"}>
        <DrawerContent
          dir="rtl"
          className={
            isMobile
              ? "h-[85vh] flex flex-col"
              : "sm:max-w-[50vw] md:max-w-[50vw] h-[85vh] flex flex-col"
          }
        >
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            <DrawerHeader className="p-0">
              <DrawerTitle className="text-xl font-bold">إتمام الشراء</DrawerTitle>
            </DrawerHeader>

            {/* Cart Summary */}
            <section className="space-y-3">
              <h3 className="text-lg font-semibold">عربة التسوق</h3>
              {cartItems.length === 0 ? (
                <p className="text-sm text-muted-foreground">لا توجد منتجات في السلة</p>
              ) : (
                <div className="space-y-3">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 border rounded-xl p-3">
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-muted">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate">{item.name}</div>
                        {item.variations && (
                          <div className="text-xs text-muted-foreground mt-0.5">
                            {item.variations.color ? `اللون: ${item.variations.color}` : ""}
                            {item.variations.size ? ` • المقاس: ${item.variations.size}` : ""}
                            {item.variations.pattern ? ` • النقش: ${item.variations.pattern}` : ""}
                          </div>
                        )}
                        <div className="text-sm mt-1">سعر الوحدة: {item.price.toLocaleString("ar-DZ")} دج</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button className="px-2 py-1 rounded border hover:bg-muted" onClick={() => decreaseQty(item.id)}>−</button>
                        <span className="px-2 font-semibold min-w-6 text-center">{item.qty}</span>
                        <button className="px-2 py-1 rounded border hover:bg-muted" onClick={() => increaseQty(item.id)}>+</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Delivery Options */}
            <section className="space-y-3">
              <h3 className="text-lg font-semibold">طرق الشحن</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className={`relative flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all shadow-sm ${shipping === "home" ? "border-primary bg-primary/5 ring-2 ring-primary/20" : "border-border hover:border-primary/50 hover:bg-muted/50"}`}>
                  <input type="radio" name="shipping2" className="sr-only" checked={shipping === "home"} onChange={() => setShipping("home")} />
                  <div className="flex-1">
                    <span className="block text-foreground font-medium">التوصيل للمنزل</span>
                    <span className="text-xs text-muted-foreground">750 دج</span>
                  </div>
                </label>
                <label className={`relative flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all shadow-sm ${shipping === "pickup" ? "border-primary bg-primary/5 ring-2 ring-primary/20" : "border-border hover:border-primary/50 hover:bg-muted/50"}`}>
                  <input type="radio" name="shipping2" className="sr-only" checked={shipping === "pickup"} onChange={() => setShipping("pickup")} />
                  <div className="flex-1">
                    <span className="block text-foreground font-medium">الإستلام من المكتب</span>
                    <span className="text-xs text-muted-foreground">مجاني</span>
                  </div>
                </label>
              </div>
              {!shipping && (
                <p className="text-xs text-destructive">الرجاء اختيار طريقة الشحن</p>
              )}
            </section>

            {/* Client Information */}
            <section className="space-y-3">
              <h3 className="text-lg font-semibold">المعلومات الشخصية</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="relative">
                  <Input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="الإسم الكامل" className="h-11 rounded-xl" />
                  {formErrors.fullName && <p className="mt-1 text-xs text-destructive">{formErrors.fullName}</p>}
                </div>
                <div className="relative">
                  <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="رقم الهاتف" className="h-11 rounded-xl" />
                  {formErrors.phone && <p className="mt-1 text-xs text-destructive">{formErrors.phone}</p>}
                </div>
                <div>
                  <Select value={wilaya} onValueChange={(v) => { setWilaya(v); setBaladia(BALADIAS[v][0]) }}>
                    <SelectTrigger className={`h-11 rounded-xl ${formErrors.fullName ? "" : ""}`}>
                      <SelectValue placeholder="الولاية" />
                    </SelectTrigger>
                    <SelectContent>
                      {WILAYAS.map((w) => (
                        <SelectItem key={w} value={w}>{w}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Select value={baladia} onValueChange={(v) => setBaladia(v)}>
                    <SelectTrigger className="h-11 rounded-xl">
                      <SelectValue placeholder="البلدية" />
                    </SelectTrigger>
                    <SelectContent>
                      {BALADIAS[wilaya].map((b) => (
                        <SelectItem key={b} value={b}>{b}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </section>

            {/* Price Summary */}
            <section className="space-y-2 border rounded-2xl p-4 bg-gradient-to-br from-muted/50 to-muted">
              <div className="flex justify-between items-center">
                <span className="text-sm text-foreground">إجمالي المنتجات</span>
                <span className="font-medium">{productsTotal.toLocaleString("ar-DZ")} دج</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-foreground">سعر التوصيل</span>
                <span className="font-medium">{deliveryFees.toLocaleString("ar-DZ")} دج</span>
              </div>
              <div className="pt-2 border-t flex justify-between items-center">
                <span className="text-lg font-semibold">المجموع النهائي</span>
                <span className="text-2xl font-bold text-primary">{grandTotal.toLocaleString("ar-DZ")} دج</span>
              </div>
            </section>

          </div>
          {/* Sticky bottom action */}
          <div className="sticky bottom-0 inset-x-0 p-4 sm:p-6 bg-white border-t">
            {cartItems.length === 0 && (
              <p className="mb-2 text-sm text-muted-foreground">لا توجد منتجات في السلة</p>
            )}
            <button
              onClick={handleMiniCheckoutSubmit}
              disabled={isSubmitting || cartItems.length === 0 || !shipping || !fullName.trim() || !phone.trim()}
              className={`w-full py-3.5 rounded-xl font-bold text-base shadow-md transition-all active:scale-[0.99] bg-gradient-to-l from-[#6C3BFF] to-[#3B82F6] text-white disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2`}
            >
              {isSubmitting && <Spinner className="size-4" />}
              تأكيد الطلب
            </button>
          </div>
        </DrawerContent>
      </Drawer>
    </Drawer>
  )
}


