import publicAsset from "./publicAsset";

const PROFILE_IMAGE = publicAsset("images/profile-avatar.jpg");
const PRODUCT_IMAGE = publicAsset("images/product-img.png");

const commentStatuses = [
  { value: "PENDING", label: "در انتظار بررسی", color: "orange" },
  { value: "PUBLISHED", label: "منتشر شده", color: "green" },
  { value: "REJECTED", label: "رد شده", color: "red" },
];

const commentHeder = [
  { id: "id", title: "شناسه" },
  { id: "author", title: "نویسنده" },
  { id: "product", title: "محصول" },
  { id: "status", title: "وضعیت" },
  { id: "contentAndAction", title: "محتوا-مدیریت" },

];

const comments = [
  {
    id: "comment-001",
    author: { id: "user-004", fullName: "زهرا رضایی", profile: PROFILE_IMAGE },
    product: {
      id: "product-001",
      title: "LG Velvet 2 Pro",
      image: PRODUCT_IMAGE,
    },
    content: "کیفیت محصول خیلی خوب بود و سفارش هم سریع به دستم رسید. ممنون از پشتیبانی خوبتون.",
    rating: 5,
    status: "PENDING",
    createdAt: "1404/02/18 - 10:45",
  },
  {
    id: "comment-002",
    author: { id: "user-002", fullName: "رضا احمدی", profile: PROFILE_IMAGE },
    product: {
      id: "product-002",
      title: "Honor 200 Pro سبز",
      image: PRODUCT_IMAGE,
    },
    content: "بسته‌بندی مناسب بود و محصول دقیقاً مطابق توضیحات سایت به دستم رسید.",
    rating: 5,
    status: "PUBLISHED",
    createdAt: "1404/02/17 - 16:20",
  },
  {
    id: "comment-003",
    author: { id: "user-003", fullName: "محمد حسینی", profile: PROFILE_IMAGE },
    product: {
      id: "product-003",
      title: "Xiaomi 14 Pro",
      image: PRODUCT_IMAGE,
    },
    content: "عملکرد گوشی خوب است، اما زمان ارسال کمی بیشتر از زمان اعلام‌شده شد.",
    rating: 4,
    status: "PENDING",
    createdAt: "1404/02/17 - 12:05",
  },
  {
    id: "comment-004",
    author: { id: "user-005", fullName: "سارا مرادی", profile: PROFILE_IMAGE },
    product: {
      id: "product-005",
      title: "Google Pixel 9 Pro",
      image: PRODUCT_IMAGE,
    },
    content: "کیفیت دوربین و سرعت دستگاه عالی است. خرید خوبی بود.",
    rating: 5,
    status: "PUBLISHED",
    createdAt: "1404/02/16 - 19:30",
  },
  {
    id: "comment-005",
    author: { id: "user-006", fullName: "امیر جلالی", profile: PROFILE_IMAGE },
    product: {
      id: "product-006",
      title: "Realme 13 Pro بنفش",
      image: PRODUCT_IMAGE,
    },
    content: "نسبت به قیمتش امکانات خوبی دارد و باتری هم برای استفادهٔ روزمره مناسب است.",
    rating: 4,
    status: "PENDING",
    createdAt: "1404/02/16 - 14:10",
  },
  {
    id: "comment-006",
    author: { id: "user-007", fullName: "علی رضایی", profile: PROFILE_IMAGE },
    product: {
      id: "product-007",
      title: "آیفون 14 قرمز",
      image: PRODUCT_IMAGE,
    },
    content: "رنگ محصول زیباست و گوشی سالم و پلمب به دستم رسید.",
    rating: 5,
    status: "PUBLISHED",
    createdAt: "1404/02/15 - 11:55",
  },
  {
    id: "comment-007",
    author: { id: "user-008", fullName: "رضا محمدی", profile: PROFILE_IMAGE },
    product: {
      id: "product-008",
      title: "Sony Xperia 1 VI",
      image: PRODUCT_IMAGE,
    },
    content: "صفحه‌نمایش و کیفیت ساخت خوب است؛ توضیحات محصول هم کامل بود.",
    rating: 4,
    status: "PENDING",
    createdAt: "1404/02/14 - 17:25",
  },
  {
    id: "comment-008",
    author: { id: "user-009", fullName: "محمد جلالی", profile: PROFILE_IMAGE },
    product: {
      id: "product-009",
      title: "Asus ROG Phone 9",
      image: PRODUCT_IMAGE,
    },
    content: "برای بازی عالی است و هنگام استفادهٔ طولانی هم عملکرد پایداری دارد.",
    rating: 5,
    status: "PUBLISHED",
    createdAt: "1404/02/14 - 09:40",
  },
  {
    id: "comment-009",
    author: { id: "user-010", fullName: "زهرا احمدی", profile: PROFILE_IMAGE },
    product: {
      id: "product-012",
      title: "Vivo Y200",
      image: PRODUCT_IMAGE,
    },
    content: "گوشی برای استفادهٔ روزمره مناسب است. لطفاً موجودی رنگ‌های دیگر را هم اعلام کنید.",
    rating: 4,
    status: "REJECTED",
    createdAt: "1404/02/13 - 15:15",
  },
  {
    id: "comment-010",
    author: { id: "user-011", fullName: "سارا محمدی", profile: PROFILE_IMAGE },
    product: {
      id: "product-016",
      title: "Honor Magic 7 بنفش",
      image: PRODUCT_IMAGE,
    },
    content: "سفارش به‌موقع رسید و پشتیبانی هم مراحل خرید را خوب راهنمایی کرد.",
    rating: 5,
    status: "PENDING",
    createdAt: "1404/02/12 - 13:00",
  },
  {
    id: "comment-011",
    author: { id: "user-012", fullName: "امیر رضایی", profile: PROFILE_IMAGE },
    product: {
      id: "product-020",
      title: "آیفون 17 پرو",
      image: PRODUCT_IMAGE,
    },
    content: "روند خرید ساده بود و بسته‌بندی محصول هم کیفیت خوبی داشت.",
    rating: 5,
    status: "PUBLISHED",
    createdAt: "1404/02/11 - 18:35",
  },
  {
    id: "comment-012",
    author: { id: "user-002", fullName: "رضا احمدی", profile: PROFILE_IMAGE },
    product: {
      id: "product-025",
      title: "Samsung Z Fold 6",
      image: PRODUCT_IMAGE,
    },
    content: "گوشی سالم به دستم رسید. ممنون می‌شوم اطلاعات ضمانت‌نامه را هم کامل‌تر کنید.",
    rating: 4,
    status: "PENDING",
    createdAt: "1404/02/10 - 10:25",
  },
];

export { comments, commentStatuses ,commentHeder };
