# Trajectory Component Customization Guide

## 🎨 كيفية تخصيص Trajectory Section

### 1. تغيير البيانات (السنوات والوظائف)

**الملف:** `src/components/sections/Experience.jsx`

```jsx
const trajectoryData = [
  {
    title: '2025',              // غير السنة
    subtitle: 'New Position',   // غير الوظيفة
    company: 'New Company',     // غير اسم الشركة
    content: 'New description...', // غير الوصف
    tags: ['Tag1', 'Tag2'],     // غير الـ tags
    images: ['/path/to/img1', '/path/to/img2'], // غير الصور
  },
  // أضف المزيد من العناصر...
]
```

### 2. تغيير الألوان

**الملف:** `src/components/ui/TrajectoryWithImages.jsx`

#### رقم السنة (العنوان الرئيسي):
```jsx
// السطر ~72 - غير الون من ember إلى أي لون آخر
<h3 className="text-6xl md:text-7xl font-bold text-ember mb-2">
```

#### الـ Tags (الكلمات المفتاحية):
```jsx
// السطر ~96 - غير الألوان
className="px-3 py-1 bg-ember/20 text-ember/80 rounded-full text-xs uppercase tracking-[0.15em]"
//          ^^^^^^^^   ^^^^^^^^^^
//         bg color    text color
```

### 3. تغيير الخط والحجم

```jsx
// العنوان الرئيسي (السنة):
className="text-6xl md:text-7xl font-bold text-ember mb-2"
//         ^^^^^^  ^^^^^^^^^
//        mobile  desktop size

// العنوان الفرعي (الوظيفة):
className="text-xl md:text-2xl font-semibold text-white"
```

### 4. تغيير تأثير Parallax

**الملف:** `src/components/ui/TrajectoryWithImages.jsx`

البحث عن السطر الذي يحتوي على `useTransform`:

```jsx
// صورة 1 - تحكم بـ speed
y: useTransform(imageY, (value) => value * 0.6),  // غير 0.6 إلى أي قيمة
//                                          ^^^

// صورة 2 - تحكم بـ speed
y: useTransform(imageY, (value) => value * 1.2),  // غير 1.2 إلى أي قيمة
//                                          ^^^^
```

**شرح القيم:**
- `0.5` = حركة ثابتة نسبياً (بطيئة)
- `1.0` = حركة عادية (نفس الـ scroll)
- `1.5` = حركة سريعة

### 5. تغيير حجم الصور

**الملف:** `src/components/ui/TrajectoryWithImages.jsx`

```jsx
// صورة 1:
className="absolute top-0 left-0 w-48 md:w-72 h-56 md:h-80 rounded-2xl..."
//                                ^^^  ^^^^  ^^^  ^^^^
//                               mobile  desktop width/height

// صورة 2:
className="absolute bottom-0 right-0 w-48 md:w-72 h-56 md:h-80 rounded-2xl..."
//                                   ^^^  ^^^^  ^^^  ^^^^
```

**شرح الفئات:**
- `w-48` = عرض 192px على الموبايل
- `md:w-72` = عرض 288px على الديسكتوب
- `h-56` = ارتفاع 224px على الموبايل
- `md:h-80` = ارتفاع 320px على الديسكتوب

### 6. تغيير Animation Duration

```jsx
// في السطر الذي يحتوي على whileInView:
initial={{ opacity: 0, y: 50 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}  // غير 0.8 إلى أي قيمة بالثواني
//                        ^^^
```

### 7. تغيير Opacity (شفافية الصور)

```jsx
// في السطر الذي يحتوي على imageOpacity:
const imageOpacity = useTransform(
  scrollYProgress,
  [0, 0.2, 0.8, 1],     // نقاط الـ scroll
  [0, 1, 1, 0]          // قيم الـ opacity
)
```

**شرح:**
- عند 0% scroll → opacity 0 (غير مرئي)
- عند 20% scroll → opacity 1 (مرئي تماماً)
- عند 80% scroll → opacity 1 (مرئي تماماً)
- عند 100% scroll → opacity 0 (غير مرئي)

### 8. تغيير spacing بين العناصر

```jsx
// في السطر:
<div className="space-y-40 md:space-y-64">
//               ^^^^^^^^  ^^^^^^^^^
//               mobile    desktop space
```

### 9. تخصيص الـ Border و Shadow للصور

```jsx
// في section الصور:
className="absolute ... rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
//                      ^^^^^^^^^^^^^^^^^^^  ^^^^^^^^^^^^^^^  ^^^^^^^^^^
//                      border radius       border color    shadow
```

### 10. تغيير الـ Sticky Position

```jsx
// في السطر:
<div className="sticky top-32">
//              ^^^^^^  ^^^^
//              sticky  distance from top
```

غير `top-32` إلى قيم مختلفة:
- `top-20` = أقرب
- `top-32` = وسط
- `top-48` = أبعد

## 🔄 أمثلة على التخصيص الشامل

### مثال 1: تغيير المظهر الكامل

```jsx
// 1. عدل الألوان في TrajectoryWithImages.jsx
text-ember → text-blue-500
bg-ember/20 → bg-blue-500/20

// 2. عدل الحجم
w-72 → w-96
h-80 → h-96

// 3. عدل الـ parallax speed
0.6 → 0.4
1.2 → 1.5
```

### مثال 2: جعل الحركة أبطأ

```jsx
// في Experience.jsx، عدل كل السنوات:
transition={{ duration: 0.8 }}  // → 1.2

// في TrajectoryWithImages.jsx، عدل الـ parallax:
value * 0.6  // → value * 0.3
value * 1.2  // → value * 0.8
```

### مثال 3: إضافة سنة جديدة

```jsx
const trajectoryData = [
  // ... الموجودة بالفعل ...
  {
    title: '2022',
    subtitle: 'Junior SEO Specialist',
    company: 'Startup Inc',
    content: 'Started my SEO journey...',
    tags: ['On-Page SEO', 'Keywords'],
    images: ['/textures/case-velocity.jpg', '/textures/case-atlas.jpg'],
  },
]
```

## 📸 إضافة صور جديدة

### الطريقة 1: استخدام صور محلية
```jsx
images: ['/textures/your-image-1.jpg', '/textures/your-image-2.jpg']
```

### الطريقة 2: استخدام URLs خارجية
```jsx
images: ['https://example.com/image1.jpg', 'https://example.com/image2.jpg']
```

## 🎬 Animation Variants المتقدمة

### تغيير نقاط الـ Opacity:
```jsx
// قبل:
[0, 0.2, 0.8, 1]  →  [0, 1, 1, 0]

// بعد (أطول):
[0, 0.1, 0.9, 1]  →  [0, 1, 1, 0]

// أو (أقصر):
[0, 0.3, 0.7, 1]  →  [0, 1, 1, 0]
```

## 🐛 Common Issues & Solutions

### المشكلة: الصور لا تظهر
**الحل:**
1. تحقق من المسار الصحيح للصور
2. تأكد من وجود الملفات في `/public/textures/`
3. افحص console للـ 404 errors

### المشكلة: الـ parallax لا يعمل
**الحل:**
1. تأكد من وجود صور كافية
2. تحقق من قيم `useTransform`
3. جرب في موقع على الويب وليس في المحرر

### المشكلة: النص ليس واضحاً
**الحل:**
1. عدل قيم الـ opacity
2. غير اللون
3. أضف text shadow

## 📚 Resources

- [Framer Motion Docs](https://www.framer.com/motion/)
- [Tailwind CSS Docs](https://tailwindcss.com/)
- [React Hooks Guide](https://react.dev/reference/react)

---

**تلميح:** استخدم DevTools في المتصفح لاختبار التغييرات بدون إعادة بناء 🔧