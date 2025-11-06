export default function ProductDescription() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12 md:py-16">
      <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">تفاصيل المنتج</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-foreground">الوصف</h3>
          <p className="text-foreground/80 leading-relaxed">
            جاكيت من الجلد الطبيعي الفاخر مع بطانة حريرية ناعمة وتصميم عصري يجمع بين الأناقة والراحة. مثالي للاستخدام
            اليومي والمناسبات الخاصة.
          </p>
          <p className="text-foreground/80 leading-relaxed">
            يتميز هذا الجاكيت بخياطة عالية الجودة وتفاصيل دقيقة تعكس الاهتمام بالجودة والأناقة. مصنوع من جلد عالي الجودة
            يوفر راحة وحماية.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-bold text-foreground">المواصفات</h3>
          <ul className="space-y-2 text-foreground/80">
            <li>• المادة: جلد طبيعي 100%</li>
            <li>• البطانة: حرير طبيعي</li>
            <li>• الألوان المتاحة: بني، أسود، بيج</li>
            <li>• الأحجام: XS إلى XXL</li>
            <li>• النمط: كلاسيكي عصري</li>
            <li>• العناية: تنظيف جاف فقط</li>
            <li>• الضمان: سنتان</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
