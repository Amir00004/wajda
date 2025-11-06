import { Truck, Shield, Headphones } from "lucide-react"

export default function FeatureColumns() {
  const features = [
    {
      icon: Truck,
      title: "توصيل سريع",
      description: "توصيل في خلال 24-48 ساعة إلى جميع أنحاء المملكة",
    },
    {
      icon: Shield,
      title: "منتجات عالية الجودة",
      description: "منتجات أصلية مع ضمان شامل",
    },
    {
      icon: Headphones,
      title: "خدمة زبائن 24/7",
      description: "فريق دعم متاح طوال الوقت",
    },
  ]

  return (
    <section className="max-w-7xl mx-auto px-4 py-12 md:py-16 border-t border-b border-border">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((feature, index) => {
          const Icon = feature.icon
          return (
            <div key={index} className="text-center">
              <div className="flex justify-center mb-4">
                <Icon size={40} className="text-primary" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
