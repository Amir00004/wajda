"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { ShoppingBag, User, Phone, MapPin, MessageSquareText, Droplets, Ruler, Sparkles, Truck, Home, Store, CreditCard, Plus, Minus } from "lucide-react"
import { useMemo, useState } from "react"

export default function CheckoutForm() {
  // Mock data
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

  // State
  const [fullName, setFullName] = useState("")
  const [phone, setPhone] = useState("")
  const [wilaya, setWilaya] = useState(WILAYAS[0])
  const [baladia, setBaladia] = useState(BALADIAS[WILAYAS[0]][0])
  const [notes, setNotes] = useState("")
  const [color, setColor] = useState("purple")
  const [size, setSize] = useState("XL")
  const [pattern, setPattern] = useState("مخملي")
  const [shipping, setShipping] = useState<"home" | "pickup">("home")
  const [qty, setQty] = useState(1)

  // Pricing
  const basePrice = 1000_00 // in DA-centimes to avoid float math
  const deliveryFees = useMemo(() => (shipping === "home" ? 750_00 : 0), [shipping])
  const total = basePrice * qty + deliveryFees
  const formatDA = (v: number) => `${(v / 100).toLocaleString("ar-DZ")} دج`

  return (
    <section className="max-w-7xl mx-auto px-4 py-8 md:py-12" dir="rtl">
      <Card className="shadow-xl rounded-2xl overflow-hidden border">
        <CardHeader className="p-0">
          <div className="bg-gradient-to-l from-[#6C3BFF] to-[#3B82F6] px-6 py-8 md:px-8 md:py-10 text-primary-foreground relative">
            <span className="absolute top-3 right-4 inline-flex items-center gap-2 text-[11px] bg-white/15 px-2.5 py-1 rounded-full backdrop-blur-md shadow-sm animate-in fade-in-0 slide-in-from-top-2">
              <Sparkles className="size-3.5" /> نموذج ذكي لتسريع عملية الشراء
            </span>
            <div className="flex items-center gap-3">
              <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3 shadow-sm">
                <ShoppingBag className="size-6" />
              </div>
              <CardTitle className="text-2xl md:text-3xl font-extrabold tracking-tight">
                صفحة الدفع
              </CardTitle>
            </div>
            <p className="mt-3 text-white/80 text-sm md:text-base">سنقوم ببناء الأقسام خطوة بخطوة</p>
                    </div>
        </CardHeader>

        <CardContent className="py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Form area */}
            <div className="lg:col-span-2 space-y-8">
              {/* Section: Personal info */}
              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="h-5 w-1 rounded-full bg-gradient-to-l from-[#6C3BFF] to-[#3B82F6]" />
                  <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                    <User className="size-5 text-primary" />
                    المعلومات الشخصية
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <User className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
                    <Input
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder=" "
                      className="peer pr-10 h-12 rounded-xl bg-white/50 dark:bg-white/5 backdrop-blur-sm border-border/70"
                    />
                    <span className="absolute right-10 top-1/2 -translate-y-1/2 text-muted-foreground transition-all text-sm pointer-events-none peer-focus:-top-2 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-xs">
                      الإسم الكامل
                    </span>
                  </div>
                  <div className="relative">
                    <Phone className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
                    <Input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder=" "
                      className="peer pr-10 h-12 rounded-xl bg-white/50 dark:bg-white/5 backdrop-blur-sm border-border/70"
                    />
                    <span className="absolute right-10 top-1/2 -translate-y-1/2 text-muted-foreground transition-all text-sm pointer-events-none peer-focus:-top-2 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-xs">
                      رقم الهاتف
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
                    <Select value={wilaya} onValueChange={(v) => { setWilaya(v); setBaladia(BALADIAS[v][0]) }}>
                      <SelectTrigger className="h-12 w-full pr-10 rounded-xl bg-white/50 dark:bg-white/5 backdrop-blur-sm border-border/70">
                        <SelectValue placeholder="الولاية" />
                      </SelectTrigger>
                      <SelectContent>
                        {WILAYAS.map((w) => (
                          <SelectItem key={w} value={w}>{w}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="relative">
                    <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
                    <Select value={baladia} onValueChange={(v) => setBaladia(v)}>
                      <SelectTrigger className="h-12 w-full pr-10 rounded-xl bg-white/50 dark:bg-white/5 backdrop-blur-sm border-border/70">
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

                <div className="relative">
                  <MessageSquareText className="absolute right-3 top-4 size-4 text-muted-foreground pointer-events-none" />
                  <Textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder=" "
                    className="peer pr-10 pt-6 min-h-24 rounded-xl bg-white/50 dark:bg-white/5 backdrop-blur-sm border-border/70"
                  />
                  <span className="absolute right-10 top-3 text-muted-foreground transition-all text-sm pointer-events-none peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-1 peer-[:not(:placeholder-shown)]:text-xs">
                    ملاحظات إضافية (اختياري)
                  </span>
                </div>
              </section>

              {/* Section: Variations */}
              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="h-5 w-1 rounded-full bg-gradient-to-l from-[#6C3BFF] to-[#3B82F6]" />
                  <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                    <Droplets className="size-5 text-primary" />
                    خيارات المنتج
                  </h3>
                </div>

                {/* Color swatches */}
                <div className="flex items-center gap-3">
                  {[
                    { k: "purple", c: "bg-fuchsia-500" },
                    { k: "blue", c: "bg-sky-500" },
                    { k: "green", c: "bg-emerald-500" },
                    { k: "orange", c: "bg-orange-400" },
                    { k: "pink", c: "bg-pink-500" },
                  ].map(({ k, c }) => (
                    <button
                      key={k}
                      onClick={() => setColor(k)}
                      className={`size-8 rounded-full border shadow-sm transition-all hover:scale-105 ${c} ${color === k ? "ring-2 ring-offset-2 ring-primary" : "ring-0"}`}
                      aria-label={k}
                    />
                  ))}
                </div>

                {/* Size buttons */}
                <div className="flex flex-wrap items-center gap-2">
                  {["S", "M", "L", "XL"].map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`px-3 py-1.5 rounded-lg border transition-all text-sm ${size === s ? "bg-primary text-primary-foreground ring-2 ring-primary/30" : "bg-background hover:bg-muted"}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>

                {/* Pattern buttons */}
                <div className="flex flex-wrap items-center gap-2">
                  {["سادة", "مخملي", "مزخرف"].map((p) => (
                    <button
                      key={p}
                      onClick={() => setPattern(p)}
                      className={`px-3 py-1.5 rounded-lg border transition-all text-sm ${pattern === p ? "bg-primary text-primary-foreground ring-2 ring-primary/30" : "bg-background hover:bg-muted"}`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </section>

              {/* Section: Shipping */}
              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="h-5 w-1 rounded-full bg-gradient-to-l from-[#6C3BFF] to-[#3B82F6]" />
                  <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                    <Truck className="size-5 text-primary" />
                    طرق الشحن
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className={`relative flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all shadow-sm ${shipping === "home" ? "border-primary bg-primary/5 ring-2 ring-primary/20" : "border-border hover:border-primary/50 hover:bg-muted/50"}`}>
                    <input type="radio" name="shipping" className="sr-only" checked={shipping === "home"} onChange={() => setShipping("home")} />
                    <Home className="size-5 text-primary" />
                    <div className="flex-1">
                      <span className="block text-foreground font-medium">توصيل للمنزل</span>
                      <span className="text-xs text-muted-foreground">{formatDA(750_00)} شامل التوصيل</span>
                    </div>
                  </label>
                  <label className={`relative flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all shadow-sm ${shipping === "pickup" ? "border-primary bg-primary/5 ring-2 ring-primary/20" : "border-border hover:border-primary/50 hover:bg-muted/50"}`}>
                    <input type="radio" name="shipping" className="sr-only" checked={shipping === "pickup"} onChange={() => setShipping("pickup")} />
                    <Store className="size-5 text-primary" />
                    <div className="flex-1">
                      <span className="block text-foreground font-medium">إستلام من المكتب</span>
                      <span className="text-xs text-muted-foreground">اختر مكتبك، مجانًا</span>
                    </div>
                  </label>
                </div>
              </section>
            </div>

            {/* Summary */}
            <aside className="lg:col-span-1">
              <div className="rounded-2xl border bg-gradient-to-br from-muted/50 to-muted p-6 space-y-5 sticky top-6 shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="h-5 w-1 rounded-full bg-gradient-to-l from-[#6C3BFF] to-[#3B82F6]" />
                  <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
                    <CreditCard className="size-5 text-primary" />
                    ملخص الطلب
                  </h3>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-foreground">سعر المنتج</span>
                    <span className="font-medium">{formatDA(basePrice)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-foreground">الكمية</span>
                    <div className="flex items-center border rounded-lg overflow-hidden">
                      <button className="px-3 py-1.5 hover:bg-muted transition-colors" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="إنقاص">
                        <Minus className="size-4" />
                      </button>
                      <span className="px-4 py-1.5 font-semibold min-w-8 text-center">{qty}</span>
                      <button className="px-3 py-1.5 hover:bg-muted transition-colors" onClick={() => setQty(qty + 1)} aria-label="زيادة">
                        <Plus className="size-4" />
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-foreground">رسوم التوصيل</span>
                    <span className="font-medium">{formatDA(deliveryFees)}</span>
                  </div>
                </div>

                <div className="pt-3 border-t">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold">الإجمالي</span>
                    <span className="text-2xl font-bold text-primary">{formatDA(total)}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <button id="buy-now-main-btn" className="w-full py-3.5 rounded-xl font-bold text-lg shadow-md hover:shadow-lg transition-all active:scale-[0.99] bg-gradient-to-l from-[#6C3BFF] to-[#3B82F6] text-white">
                    شراء الآن
                  </button>
                  <button id="checkout-submit-btn" className="w-full py-3.5 rounded-xl font-bold text-lg border-2 border-primary text-primary hover:bg-primary/10 transition-all">
                    إضافة إلى السلة
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
