import RatingStars from "@/components/product/rating-stars"

const MOCK_REVIEWS = [
  {
    author: "أحمد محمد",
    rating: 5,
    date: "2024-10-15",
    comment: "منتج ممتاز جداً! الجودة عالية والتوصيل سريع. أنصح الجميع بشراء هذا الجاكيت.",
  },
  {
    author: "فاطمة علي",
    rating: 4,
    date: "2024-10-10",
    comment: "جاكيت جميل وأنيق. الحجم مناسب والمادة ناعمة. شكراً لكم.",
  },
  {
    author: "سارة خالد",
    rating: 5,
    date: "2024-10-05",
    comment: "أفضل جاكيت أملكه! مريح جداً وأنيق. السعر مناسب للجودة.",
  },
]

export default function ReviewsSection() {
  const averageRating = (MOCK_REVIEWS.reduce((sum, r) => sum + r.rating, 0) / MOCK_REVIEWS.length).toFixed(1)

  return (
    <section className="max-w-7xl mx-auto px-4 py-12 md:py-16 border-t border-border">
      <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">التقييمات</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div className="text-center">
          <div className="text-4xl font-bold text-primary mb-2">{averageRating}</div>
          <RatingStars rating={Number.parseFloat(averageRating)} />
          <p className="text-sm text-muted-foreground mt-2">من {MOCK_REVIEWS.length} تقييم</p>
        </div>

        <div className="md:col-span-2">
          <button className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:bg-accent transition-colors">
            اكتب تقييماً
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {MOCK_REVIEWS.map((review, index) => (
          <div key={index} className="border border-border rounded-lg p-4">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h4 className="font-semibold text-foreground">{review.author}</h4>
                <RatingStars rating={review.rating} size={14} />
              </div>
              <span className="text-sm text-muted-foreground">{review.date}</span>
            </div>
            <p className="text-foreground/80">{review.comment}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
