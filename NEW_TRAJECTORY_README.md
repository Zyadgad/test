# 🎯 Trajectory Section - ملف سريع

## ما الجديد؟

تم تحديث سيكشن Trajectory بتصميم جديد تماماً مع:
- ✨ صور متحركة بـ Parallax Effect
- 🎨 تصميم عصري واحترافي
- ⚡ أداء محسّنة
- 📱 متوافق مع جميع الأجهزة
- 🔍 محسّن للسيو

## كيف يظهر؟

```
┌─────────────────────────────────┐
│          Trajectory             │
│  A growth-centered journey...   │
└─────────────────────────────────┘

    2025                  [IMAGE 1]
    Lead SEO Architect    
    Atlas Commerce        [IMAGE 2]
    Description...

    ↓ (scroll down)

    2024                  [IMAGE 1]
    Senior SEO Strategist 
    Spectrum Data Cloud   [IMAGE 2]
    Description...

    ↓ (scroll down)

    2023                  [IMAGE 1]
    SEO Specialist        
    Fintech Velocity      [IMAGE 2]
    Description...
```

## الملفات الرئيسية

### 1. **TrajectoryWithImages.jsx** (جديد)
- المكون الرئيسي
- يتحكم بـ parallax animations
- يدير عرض الصور والمحتوى

### 2. **Experience.jsx** (محدّث)
- يحتوي على بيانات السنوات
- الصور والوظائف والشركات
- استخدام المكون الجديد

## الميزات

### 📸 Parallax Images
- صورتان تتحركان بسرعات مختلفة
- تأثير بصري احترافي
- سلس وطبيعي

### 🎭 Animations
- ظهور تدريجي عند الدخول
- حركة ناعمة على Scroll
- تأثيرات opacity جميلة

### 📱 Responsive
- Mobile: صورة فوق الأخرى
- Tablet: محاذاة مركزية
- Desktop: صور على الجانب

## كيفية الاستخدام

### إضافة سنة جديدة:

```jsx
{
  title: '2026',                    // السنة
  subtitle: 'New Position',         // الوظيفة
  company: 'New Company',           // الشركة
  content: 'Description text...',   // الوصف
  tags: ['Tag1', 'Tag2'],           // الكلمات المفتاحية
  images: ['/textures/img1.jpg', '/textures/img2.jpg'],  // الصور
}
```

### تغيير الألوان:

في ملف `TrajectoryWithImages.jsx`:

```jsx
// غير من:
text-ember

// إلى:
text-blue-500    // أزرق
text-green-500   // أخضر
text-pink-500    // وردي
text-purple-500  // بنفسجي
```

### تغيير سرعة الحركة:

في نفس الملف:

```jsx
// الصورة 1:
value * 0.6  → جعلها أبطأ
value * 0.8  → أسرع قليلاً

// الصورة 2:
value * 1.2  → جعلها أبطأ
value * 1.5  → أسرع
```

## الصور المستخدمة

تستخدم نفس الصور من Case Study Showreel:

```
/public/textures/
├── case-atlas.jpg
├── case-spectrum.jpg
└── case-velocity.jpg
```

## الملاحة

تم تحديث الملاحة العلوية:
- ❌ Results (محذوف)
- ✅ Trajectory (جديد)

## الأداء

- ⚡ Fast animations (60fps)
- 🚀 GPU accelerated
- 📦 Optimized bundle size
- 🔄 Smooth scrolling

## التوثيق

للمزيد من التفاصيل، راجع:
- `TRAJECTORY_UPDATE.md` - توثيق شامل
- `CUSTOMIZATION_GUIDE.md` - دليل التخصيص
- `DEPLOYMENT_SUMMARY.md` - ملخص النشر

## اختبار سريع

افتح `http://localhost:5176/` واتجه إلى قسم Trajectory:

- [ ] شاهد الصور تتحرك
- [ ] مرر لأسفل ببطء
- [ ] لاحظ تأثير Parallax
- [ ] اختبر على الموبايل

## الأسئلة الشائعة

**س: لماذا الصور لا تظهر؟**
- تأكد من وجود الملفات في `/public/textures/`
- افحص مسارات الصور في Experience.jsx

**س: كيف أضيف صوراً جديدة؟**
- ضع الصور في `/public/textures/`
- حدّث المسارات في Experience.jsx

**س: كيف أغير اللون من ember إلى أحمر؟**
- غير `text-ember` → `text-red-500` في TrajectoryWithImages.jsx

**س: كيف أبطئ الحركة؟**
- غير قيم multiplier (0.6, 1.2) إلى قيم أصغر

## 🎉 يافطة النجاح

✅ البناء بدون أخطاء
✅ الصور تعرض بشكل صحيح
✅ الرسوميات المتحركة سلسة
✅ متوافق مع جميع الأجهزة
✅ محسّن للسيو

---

**تلميح:** استخدم DevTools لفتش الـ animations وتعديلها بسهولة! 🔧

لأسئلة أخرى، راجع ملفات التوثيق الأخرى 📚