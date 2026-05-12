import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import HeroBanner from "./HeroBanner";

// ==================== TRANSLATIONS ====================
const LANG = {
  ar: {
    dir: "rtl",
    siteName: "PlazaaLive",
    tagline: "متجر الإلكترونيات",
    search: "ابحث عن منتجاتك...",
    login: "دخول",
    cart: "السلة",
    cartTitle: "سلة التسوق",
    cartEmpty: "سلتك فاضية",
    cartEmptySub: "أضف منتجات وابدأ التسوق!",
    total: "الإجمالي",
    shipping: "الشحن",
    free: "مجاني",
    checkout: "إتمام الطلب",
    addToCart: "أضف إلى السلة",
    addedToCart: (n) => `تمت إضافة ${n} ✓`,
    outOfStock: "نفذ من المخزون",
    lastItems: (n) => `آخر ${n} قطع!`,
    shopNow: "تسوق الآن",
    viewAll: "عرض الكل",
    heroTitle: "تسوّق الإلكترونيات",
    heroHighlight: "بأفضل الأسعار",
    heroSub: "أكثر من 500 منتج أصيل — شحن سريع لجميع أنحاء الكويت",
    allCats: "الكل",
    cats: ["الكل","جوالات","لابتوب","سماعات","شاشات","تابلت","ألعاب","ساعات"],
    sortLabel: "ترتيب",
    sorts: [["default","الافتراضي"],["asc","الأرخص"],["desc","الأغلى"],["rating","الأعلى تقييماً"]],
    results: (n) => `${n} منتج`,
    noResults: "ما فيه نتائج",
    noResultsSub: "جرب كلمة بحث ثانية",
    reviews: (n) => `${n.toLocaleString("ar")} تقييم`,
    inStock: (n) => `🟢 ${n} في المخزون`,
    currency: "د.ك",
    feats: [
      {icon:"✅", t:"ضمان الأصالة", s:"منتجات أصيلة 100%"},
      {icon:"🔒", t:"دفع آمن", s:"حماية كاملة"},
    ],
    badges: {best:"الأكثر مبيعاً", new:"جديد", sale:"عرض", low:"ينفذ قريباً"},
    footerDesc: "وجهتك الأولى للإلكترونيات الأصيلة في الكويت",
    footerLinks: [
      {h:"المتجر", l:["المنتجات","العروض","الجديد","الأكثر مبيعاً"]},
      {h:"خدمة العملاء", l:["تواصل معنا","الشحن","الإرجاع","الأسئلة الشائعة"]},
      {h:"تابعنا", l:["Instagram","TikTok","Twitter/X","YouTube"]},
    ],
    copy: "© 2026 PlazaaLive — جميع الحقوق محفوظة",
    wishlist: "المفضلة",
    close: "إغلاق",
    qty: "الكمية",
    description: "الوصف",
    specs: "المواصفات",
    related: "منتجات مشابهة",
    compare: "مقارنة",
    addToCompare: "أضف للمقارنة",
    removeCompare: "إزالة",
    compareTitle: "مقارنة المنتجات",
    discountCode: "رمز الخصم",
    apply: "تطبيق",
    customerInfo: "معلومات العميل",
    name: "الاسم",
    phone: "الهاتف",
    governorate: "المحافظة",
    area: "المنطقة",
    block: "القطعة",
    street: "الشارع",
    houseNo: "رقم المنزل",
    landmark: "علامة مميزة",
    deliveryNote: "ملاحظات التوصيل",
    placeOrder: "تأكيد الطلب",
    orderConfirmed: "تم استلام طلبك! رقم الطلب:",
    backToStore: "العودة للمتجر",
  },
  en: {
    dir: "ltr",
    siteName: "PlazaaLive",
    tagline: "Electronics Store",
    search: "Search products...",
    login: "Sign In",
    cart: "Cart",
    cartTitle: "Shopping Cart",
    cartEmpty: "Your cart is empty",
    cartEmptySub: "Add products and start shopping!",
    total: "Total",
    shipping: "Shipping",
    free: "Free",
    checkout: "Checkout",
    addToCart: "Add to Cart",
    addedToCart: (n) => `${n} added ✓`,
    outOfStock: "Out of Stock",
    lastItems: (n) => `Only ${n} left!`,
    shopNow: "Shop Now",
    viewAll: "View All",
    heroTitle: "Shop Electronics",
    heroHighlight: "At Best Prices",
    heroSub: "500+ authentic products — Fast delivery across Kuwait",
    allCats: "All",
    cats: ["All","Phones","Laptops","Headphones","Screens","Tablets","Gaming","Watches"],
    sortLabel: "Sort",
    sorts: [["default","Default"],["asc","Lowest Price"],["desc","Highest Price"],["rating","Top Rated"]],
    results: (n) => `${n} products`,
    noResults: "No results found",
    noResultsSub: "Try a different search term",
    reviews: (n) => `${n.toLocaleString()} reviews`,
    inStock: (n) => `🟢 ${n} in stock`,
    currency: "KWD",
    feats: [
      {icon:"✅", t:"Authenticity Guarantee", s:"100% genuine products"},
      {icon:"🔒", t:"Secure Payment", s:"Full protection"},
    ],
    badges: {best:"Best Seller", new:"New", sale:"Sale", low:"Almost Gone"},
    footerDesc: "Your #1 destination for authentic electronics in Kuwait",
    footerLinks: [
      {h:"Store", l:["Products","Offers","New Arrivals","Best Sellers"]},
      {h:"Support", l:["Contact Us","Shipping","Returns","FAQ"]},
      {h:"Follow Us", l:["Instagram","TikTok","Twitter/X","YouTube"]},
    ],
    copy: "© 2026 PlazaaLive — All rights reserved",
    wishlist: "Wishlist",
    close: "Close",
    qty: "Quantity",
    description: "Description",
    specs: "Specifications",
    related: "Related Products",
    compare: "Compare",
    addToCompare: "Add to Compare",
    removeCompare: "Remove",
    compareTitle: "Compare Products",
    discountCode: "Discount Code",
    apply: "Apply",
    customerInfo: "Customer Info",
    name: "Name",
    phone: "Phone",
    governorate: "Governorate",
    area: "Area",
    block: "Block",
    street: "Street",
    houseNo: "House No",
    landmark: "Landmark",
    deliveryNote: "Delivery Notes",
    placeOrder: "Place Order",
    orderConfirmed: "Your order has been received! Order ID:",
    backToStore: "Back to Store",
  }
};

// ==================== DEFAULT PRODUCTS ====================
const DEFAULT_PRODUCTS = [
  {
    id:1, nameAr:"سوني WH-1000XM5", nameEn:"Sony WH-1000XM5",
    catAr:"سماعات", catEn:"Headphones",
    price:129, oldPrice:159, rating:4.9, reviews:2341,
    badge:"best", emoji:"🎧", stock:12, color:"#3a8f6f",
    descAr:"سماعات لاسلكية من سوني مع أفضل خاصية إلغاء الضوضاء في السوق، بطارية تدوم 30 ساعة وصوت استثنائي.",
    descEn:"Sony's flagship wireless headphones with industry-leading noise cancellation, 30-hour battery, and exceptional sound quality.",
    specs:[["النوع","Over-Ear لاسلكي"],["البطارية","30 ساعة"],["الاتصال","Bluetooth 5.2"],["الوزن","250 جرام"]],
    featured: true
  },
  {
    id:2, nameAr:"آيفون 16 برو", nameEn:"iPhone 16 Pro",
    catAr:"جوالات", catEn:"Phones",
    price:389, oldPrice:null, rating:4.8, reviews:5120,
    badge:"new", emoji:"📱", stock:5, color:"#2d7a5c",
    descAr:"أحدث جوال من أبل بمعالج A18 Pro وكاميرا 48 ميجابكسل وشاشة Super Retina XDR.",
    descEn:"Apple's latest flagship with A18 Pro chip, 48MP camera system, and stunning Super Retina XDR display.",
    specs:[["الشاشة","6.3 بوصة OLED"],["المعالج","Apple A18 Pro"],["الكاميرا","48MP Triple"],["التخزين","128GB - 1TB"]],
    featured: true
  },
  {
    id:3, nameAr:"ماك بوك إير M3", nameEn:"MacBook Air M3",
    catAr:"لابتوب", catEn:"Laptops",
    price:499, oldPrice:549, rating:4.9, reviews:1876,
    badge:"sale", emoji:"💻", stock:8, color:"#4aab86",
    descAr:"لابتوب رفيع وخفيف من أبل بمعالج M3 القوي، شاشة Liquid Retina و18 ساعة بطارية.",
    descEn:"Apple's ultra-thin laptop with powerful M3 chip, stunning Liquid Retina display, and up to 18 hours battery.",
    specs:[["الشاشة","13.6 بوصة Liquid Retina"],["المعالج","Apple M3"],["الرام","8GB - 24GB"],["التخزين","256GB - 2TB"]],
    featured: false
  },
  {
    id:4, nameAr:'سامسونج OLED 65"', nameEn:'Samsung 4K OLED 65"',
    catAr:"شاشات", catEn:"Screens",
    price:729, oldPrice:869, rating:4.7, reviews:934,
    badge:"sale", emoji:"🖥️", stock:3, color:"#3a8f6f",
    descAr:"تلفزيون OLED بدقة 4K من سامسونج بتقنية Quantum HDR وصوت Dolby Atmos.",
    descEn:"Samsung's stunning 4K OLED TV with Quantum HDR technology and immersive Dolby Atmos sound.",
    specs:[["الحجم","65 بوصة"],["الدقة","4K UHD OLED"],["معدل التحديث","144Hz"],["الصوت","Dolby Atmos"]],
    featured: false
  },
  {
    id:5, nameAr:"آيباد برو M4", nameEn:"iPad Pro M4",
    catAr:"تابلت", catEn:"Tablets",
    price:349, oldPrice:null, rating:4.8, reviews:2105,
    badge:"new", emoji:"📲", stock:15, color:"#2d7a5c",
    descAr:"أقوى آيباد على الإطلاق بمعالج M4 وشاشة Ultra Retina XDR وتصميم رفيع جداً.",
    descEn:"The most powerful iPad ever with M4 chip, Ultra Retina XDR display, and incredibly thin design.",
    specs:[["الشاشة","11 / 13 بوصة OLED"],["المعالج","Apple M4"],["التخزين","256GB - 2TB"],["الكاميرا","12MP Wide"]],
    featured: true
  },
  {
    id:6, nameAr:"بلايستيشن 5 سليم", nameEn:"PS5 Slim",
    catAr:"ألعاب", catEn:"Gaming",
    price:179, oldPrice:209, rating:4.9, reviews:8743,
    badge:"low", emoji:"🎮", stock:2, color:"#4aab86",
    descAr:"جهاز PlayStation 5 Slim بتصميم أنحف وأخف مع نفس الأداء القوي ودعم الألعاب بدقة 4K.",
    descEn:"The slimmer PS5 with the same powerful performance, 4K gaming support, and ray-tracing technology.",
    specs:[["وحدة المعالجة","AMD Zen 2 8-Core"],["الرسوميات","AMD RDNA 2"],["التخزين","1TB SSD"],["الدقة","حتى 8K"]],
    featured: false
  },
  {
    id:7, nameAr:"أبل ووتش Ultra 2", nameEn:"Apple Watch Ultra 2",
    catAr:"ساعات", catEn:"Watches",
    price:259, oldPrice:289, rating:4.8, reviews:1432,
    badge:"sale", emoji:"⌚", stock:9, color:"#2d7a5c",
    descAr:"ساعة أبل الأقوى للمغامرات الخارجية، مع GPS دقيق ومقاومة ماء حتى 100 متر.",
    descEn:"Apple's most rugged watch for outdoor adventures, with precision GPS and 100m water resistance.",
    specs:[["الشاشة","49mm LTPO OLED"],["GPS","L1 و L5 Dual"],["البطارية","60 ساعة"],["المقاومة","100 متر ماء"]],
    featured: false
  },
  {
    id:8, nameAr:"ماك بوك برو M4", nameEn:"MacBook Pro M4",
    catAr:"لابتوب", catEn:"Laptops",
    price:799, oldPrice:null, rating:4.9, reviews:987,
    badge:"new", emoji:"🖥️", stock:6, color:"#3a8f6f",
    descAr:"لابتوب احترافي بمعالج M4 Pro القوي، شاشة Liquid Retina XDR وأداء لا مثيل له.",
    descEn:"Professional laptop with powerful M4 Pro chip, Liquid Retina XDR display and unparalleled performance.",
    specs:[["الشاشة","14 / 16 بوصة XDR"],["المعالج","Apple M4 Pro"],["الرام","24GB - 96GB"],["التخزين","512GB - 8TB"]],
    featured: true
  },
];

// ==================== Kuwait Areas ====================
const kuwaitAreas = {
  "محافظة العاصمة": ["الشرق", "القبلة", "المرقاب", "الدسمة", "الدعية", "الشامية"],
  "حولي": ["السالمية", "بيان", "مشرف", "حولي", "ميدان حولي", "البدع"],
  "الفروانية": ["الفروانية", "خيطان", "الرابية", "الأندلس", "جليب الشيوخ"],
  "الجهراء": ["الجهراء", "الصليبية", "القصر", "تيماء", "العبدلي"],
  "مبارك الكبير": ["صباح السالم", "أبو فطيرة", "الفحيحيل", "المسايل", "القصور"],
  "الأحمدي": ["الأحمدي", "الوفرة", "الفحيحيل", "المنقف", "المهبولة"],
};

// ==================== Logo Component ====================
function Logo({ dark }) {
  return (
    <div style={{display:"flex",alignItems:"center",gap:8}}>
      <svg width="34" height="34" viewBox="0 0 38 38" fill="none">
        <rect x="4" y="2" width="22" height="34" rx="4" fill="#3a8f6f"/>
        <rect x="8" y="8" width="14" height="3" rx="1.5" fill="white" opacity="0.9"/>
        <rect x="8" y="27" width="14" height="3" rx="1.5" fill="white" opacity="0.9"/>
        <polygon points="28,11 36,16 36,22 28,27" fill="#3a8f6f"/>
      </svg>
      <span style={{fontFamily:"'Playfair Display',Georgia,serif", fontWeight:900, fontSize:22, letterSpacing:-0.5, lineHeight:1}}>
        <span style={{color: dark ? "#fff" : "#0f1a14"}}>Plazaa</span>
        <span style={{color:"#3a8f6f"}}>Live</span>
      </span>
    </div>
  );
}

// ==================== Badge Colors ====================
const BADGE_COLORS = {
  best: {bg:"#3a8f6f", color:"#fff"},
  new:  {bg:"#2563eb", color:"#fff"},
  sale: {bg:"#dc2626", color:"#fff"},
  low:  {bg:"#d97706", color:"#fff"},
};

// ==================== Skeleton Loader ====================
function ProductSkeleton() {
  return (
    <div style={{background:"var(--card)", borderRadius:18, border:"1px solid var(--border)", overflow:"hidden", padding:"28px 16px", animation:"pulse 1.5s infinite"}}>
      <div style={{width:80, height:80, background:"var(--border)", borderRadius:40, margin:"0 auto 16px"}}/>
      <div style={{height:16, background:"var(--border)", borderRadius:8, marginBottom:8, width:"70%"}}/>
      <div style={{height:12, background:"var(--border)", borderRadius:8, marginBottom:12, width:"90%"}}/>
      <div style={{height:24, background:"var(--border)", borderRadius:8, width:"50%"}}/>
    </div>
  );
}

// ==================== Product Card with Quantity, Compare, Wishlist ====================
function ProductCard({ product, isAr, T, addToCart, toggleWish, wishlist, openModal, addToCompare, isCompared }) {
  const [qty, setQty] = useState(1);
  const inWishlist = wishlist.includes(product.id);
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : null;
  let stockStatus = "";
  if (product.stock === 0) stockStatus = T.outOfStock;
  else if (product.stock <= 3) stockStatus = T.lastItems(product.stock);
  else stockStatus = T.inStock(product.stock);
  const stockColor = product.stock === 0 ? "#999" : (product.stock <= 3 ? "#dc2626" : "#4aab86");

  const increaseQty = () => { if (qty < product.stock) setQty(qty + 1); };
  const decreaseQty = () => { if (qty > 1) setQty(qty - 1); };
  const handleAdd = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
    setQty(1);
  };

  return (
    <div className="pcard" style={{background:"var(--card)", border:"1px solid var(--border)", borderRadius:18, overflow:"hidden", cursor:"pointer"}}>
      <div onClick={() => openModal(product)} style={{position:"relative", background:`linear-gradient(135deg,${product.color}18, var(--bg2))`, padding:"28px 16px", textAlign:"center", fontSize:"clamp(60px,12vw,80px)"}}>
        {product.emoji}
        {product.badge && (
          <span style={{position:"absolute", top:10, [isAr?"right":"left"]:10, background:BADGE_COLORS[product.badge].bg, color:"#fff", padding:"3px 10px", borderRadius:20, fontSize:11, fontWeight:700}}>
            {T.badges[product.badge]}
          </span>
        )}
        {discount && (
          <span style={{position:"absolute", top:10, [isAr?"left":"right"]:10, background:"#dc2626", color:"#fff", padding:"3px 8px", borderRadius:20, fontSize:11, fontWeight:700}}>
            -{discount}%
          </span>
        )}
        <button onClick={(e)=>{e.stopPropagation(); toggleWish(product.id);}} style={{position:"absolute", bottom:10, [isAr?"left":"right"]:10, background:"var(--card)cc", border:"none", borderRadius:"50%", width:34, height:34, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", fontSize:16, boxShadow:"0 2px 8px rgba(0,0,0,0.15)"}}>
          {inWishlist ? "❤️" : "🤍"}
        </button>
        <button onClick={(e)=>{e.stopPropagation(); addToCompare(product);}} style={{position:"absolute", top:10, [isAr?"left":"right"]:10, background:"var(--card)cc", border:"none", borderRadius:"50%", width:34, height:34, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", fontSize:16, boxShadow:"0 2px 8px rgba(0,0,0,0.15)"}}>
          {isCompared ? "✅" : "🔄"}
        </button>
      </div>
      <div style={{padding:"14px"}}>
        <p style={{color:"var(--text3)", fontSize:11, marginBottom:4}}>{isAr ? product.catAr : product.catEn}</p>
        <h3 onClick={() => openModal(product)} style={{fontWeight:800, fontSize:"clamp(13px,2.5vw,15px)", marginBottom:8, lineHeight:1.4}}>
          {isAr ? product.nameAr : product.nameEn}
        </h3>
        <div style={{display:"flex", alignItems:"center", gap:4, marginBottom:12}}>
          <span style={{color:"#f59e0b", fontSize:12}}>★</span>
          <span style={{fontWeight:700, fontSize:12}}>{product.rating}</span>
          <span style={{color:"var(--text3)", fontSize:11}}>({T.reviews(product.reviews)})</span>
          {product.stock <= 3 && (
            <span style={{marginLeft:"auto", color:stockColor, fontSize:10, fontWeight:800}}>
              {stockStatus}
            </span>
          )}
        </div>
        <div style={{display:"flex", alignItems:"center", justifyContent:"space-between", gap:8, flexWrap:"wrap"}}>
          <div>
            <span style={{fontWeight:900, fontSize:18, color:"var(--accent)"}}>{product.price}</span>
            <span style={{fontSize:11, color:"var(--text3)"}}> {T.currency}</span>
            {product.oldPrice && <div style={{fontSize:11, textDecoration:"line-through", color:"var(--text3)"}}>{product.oldPrice} {T.currency}</div>}
          </div>
          {product.stock > 0 && (
            <div style={{display:"flex", alignItems:"center", gap:4}}>
              <button onClick={(e)=>{e.stopPropagation(); decreaseQty();}} style={{background:"var(--border)", border:"none", width:28, height:28, borderRadius:6, cursor:"pointer", fontSize:16, fontWeight:700}}>-</button>
              <span style={{minWidth:24, textAlign:"center", fontWeight:700}}>{qty}</span>
              <button onClick={(e)=>{e.stopPropagation(); increaseQty();}} style={{background:"var(--accent)", border:"none", width:28, height:28, borderRadius:6, color:"#fff", cursor:"pointer", fontSize:16, fontWeight:700}}>+</button>
            </div>
          )}
          <button onClick={(e)=>{e.stopPropagation(); handleAdd();}} disabled={product.stock===0} className="abtn" style={{background:product.stock===0?"#ccc":"var(--accent)", border:"none", borderRadius:10, color:"#fff", padding:"8px 12px", fontFamily:"Cairo", fontWeight:800, fontSize:12, cursor:product.stock===0?"not-allowed":"pointer", flexShrink:0}}>
            {product.stock===0 ? T.outOfStock : T.addToCart}
          </button>
        </div>
      </div>
    </div>
  );
}
// ==================== MAIN COMPONENT ====================
export default function PlazaaLiveStore() {
  // States
  const [lang, setLang] = useState("ar");
  const [dark, setDark] = useState(() => window.matchMedia("(prefers-color-scheme: dark)").matches);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [cat, setCat] = useState(0);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [product, setProduct] = useState(null);
  const [notif, setNotif] = useState(null);
  const [detailTab, setDetailTab] = useState("description");
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [discountCodeInput, setDiscountCodeInput] = useState("");
  const [discountApplied, setDiscountApplied] = useState({ code: "", percent: 0 });
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(null);
  const [customerForm, setCustomerForm] = useState({
    name: "", phone: "", governorate: "", area: "", block: "", street: "", houseNo: "", landmark: "", deliveryNote: ""
  });

  // Data from localStorage
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("products");
    return saved ? JSON.parse(saved) : DEFAULT_PRODUCTS;
  });
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem("orders");
    return saved ? JSON.parse(saved) : [];
  });
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem("settings");
    return saved ? JSON.parse(saved) : {
      themeColor: "#10b981",
      lowStockThreshold: 3,
      enableOffers: true,
      bannerText: "",
      enableWhatsApp: false,
      whatsappNumber: "",
      discountCodes: [{ code: "SAVE10", discountPercent: 10, expires: "2025-12-31" }]
    };
  });
  const [compareList, setCompareList] = useState([]);

  // Refs
  const productsRef = useRef(null);
  const dealsRef = useRef(null);
  const contactRef = useRef(null);

  const T = LANG[lang];
  const isAr = lang === "ar";

  // Auto dark mode
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e) => setDark(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // CSS Variables
  const css = dark ? {
    "--bg": "#0a0f0d", "--bg2": "#111810", "--card": "#161e1a", "--border": "#1f2d26",
    "--text": "#e8f0eb", "--text2": "#7a9e8a", "--text3": "#4a6b58", "--accent": settings.themeColor,
    "--accentL": "#34d399", "--white": "#161e1a", "--shadow": "rgba(0,0,0,0.5)", "--input": "#1a2620", "--hover": "#1f2d26",
  } : {
    "--bg": "#f5f7f5", "--bg2": "#eef2ee", "--card": "#ffffff", "--border": "#dde8e2",
    "--text": "#0f1a14", "--text2": "#5a7a68", "--text3": "#9ab8a6", "--accent": settings.themeColor,
    "--accentL": "#059669", "--white": "#ffffff", "--shadow": "rgba(16,185,129,0.12)", "--input": "#eef2ee", "--hover": "#e8f0eb",
  };
  const v = (name) => css[name];

  // Notify
  const notify = useCallback((msg) => {
    setNotif(msg);
    setTimeout(() => setNotif(null), 2200);
  }, []);

  // Cart functions
  const addToCart = useCallback((p) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === p.id);
      const currentQty = existing ? existing.qty : 0;
      if (currentQty >= p.stock) {
        notify(`الحد الأقصى ${p.stock} قطع فقط`);
        return prev;
      }
      if (existing) return prev.map(i => i.id === p.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...p, qty: 1 }];
    });
    notify(T.addedToCart(isAr ? p.nameAr : p.nameEn));
  }, [T, isAr, notify]);

  const updateQty = useCallback((id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id !== id) return item;
      const newQty = Math.max(1, item.qty + delta);
      const productStock = products.find(p => p.id === id)?.stock || 0;
      if (newQty > productStock) {
        notify(`لا يمكن تجاوز الكمية المتاحة (${productStock})`);
        return item;
      }
      return { ...item, qty: newQty };
    }));
  }, [notify, products]);

  const removeFromCart = useCallback((id) => setCart(p => p.filter(i => i.id !== id)), []);
  const toggleWish = useCallback((id) => setWishlist(p => p.includes(id) ? p.filter(i=>i!==id) : [...p, id]), []);
  const addToCompare = useCallback((product) => {
    if (compareList.length >= 2) notify("يمكنك مقارنة منتجين فقط");
    else if (!compareList.find(p => p.id === product.id)) setCompareList([...compareList, product]);
  }, [compareList, notify]);
  const removeCompare = useCallback((id) => setCompareList(compareList.filter(p => p.id !== id)), [compareList]);

  const cartTotal = useMemo(() => cart.reduce((s,i) => s + i.price*i.qty, 0), [cart]);
  const cartCount = useMemo(() => cart.reduce((s,i) => s + i.qty, 0), [cart]);
  const finalTotal = useMemo(() => cartTotal * (1 - discountApplied.percent / 100), [cartTotal, discountApplied]);

  const applyDiscountCode = (code) => {
    const found = settings.discountCodes?.find(d => d.code === code && new Date(d.expires) > new Date());
    if (found) setDiscountApplied({ code: found.code, percent: found.discountPercent });
    else notify("رمز خصم غير صالح أو منتهي");
  };

  // Filter and sort products
  const filtered = useMemo(() => {
    let result = [...products];
    if (cat !== 0) {
      result = result.filter(p => isAr ? p.catAr === T.cats[cat] : p.catEn === T.cats[cat]);
    }
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(p => p.nameAr.toLowerCase().includes(q) || p.nameEn.toLowerCase().includes(q));
    }
    if (sort === "asc") result.sort((a,b) => a.price - b.price);
    else if (sort === "desc") result.sort((a,b) => b.price - a.price);
    else if (sort === "rating") result.sort((a,b) => b.rating - a.rating);
    return result;
  }, [products, cat, search, sort, isAr, T.cats]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products.filter(p => p.id !== product.id && (isAr ? p.catAr === product.catAr : p.catEn === product.catEn)).slice(0,3);
  }, [product, isAr, products]);

  // Scroll to products
  const scrollToProducts = () => productsRef.current?.scrollIntoView({ behavior: "smooth" });

  // Checkout functions
  const handleCheckout = () => setShowCheckoutForm(true);
  const placeOrder = () => {
    if (!customerForm.name || !customerForm.phone || !customerForm.governorate || !customerForm.area || !customerForm.street) {
      notify("يرجى إكمال جميع الحقول المطلوبة");
      return;
    }
    const newOrder = {
      id: Date.now(),
      date: new Date(),
      items: cart.map(i => ({ id: i.id, name: isAr ? i.nameAr : i.nameEn, qty: i.qty, price: i.price })),
      total: finalTotal,
      customer: customerForm,
      status: "processing"
    };
    setOrders([...orders, newOrder]);
    localStorage.setItem("orders", JSON.stringify([...orders, newOrder]));
    setCart([]);
    setDiscountApplied({ code: "", percent: 0 });
    setCustomerForm({ name: "", phone: "", governorate: "", area: "", block: "", street: "", houseNo: "", landmark: "", deliveryNote: "" });
    setShowCheckoutForm(false);
    setOrderPlaced(newOrder.id);
    notify(`${T.orderConfirmed} ${newOrder.id}`);
  };

  const whatsappOrder = () => {
    const msg = encodeURIComponent(`مرحباً، أريد شراء هذه المنتجات:\n${cart.map(i => `${isAr ? i.nameAr : i.nameEn} x${i.qty} = ${i.price*i.qty} KWD`).join("\n")}\nالإجمالي بعد الخصم: ${finalTotal} KWD\nالعميل: ${customerForm.name}\nالهاتف: ${customerForm.phone}\nالعنوان: ${customerForm.governorate} - ${customerForm.area} - قطعة ${customerForm.block} - شارع ${customerForm.street} - منزل ${customerForm.houseNo}\nملاحظات: ${customerForm.deliveryNote}`);
    window.open(`https://wa.me/${settings.whatsappNumber || "96500000000"}?text=${msg}`, "_blank");
  };

  // Footer link actions
  const footerLinkActions = {
    "المنتجات": scrollToProducts, "Products": scrollToProducts,
    "العروض": scrollToProducts, "Offers": scrollToProducts,
    "تواصل معنا": () => alert("البريد الإلكتروني: support@plazaalive.com"), "Contact Us": () => alert("Email: support@plazaalive.com"),
  };
  const handleFooterLink = (text) => { if (footerLinkActions[text]) footerLinkActions[text](); };
// ==================== JSX Return ====================
  return (
    <div style={{...Object.fromEntries(Object.entries(css).map(([k,v]) => [k,v])), background: "var(--bg)", color: "var(--text)", minHeight: "100vh", fontFamily: "Cairo, sans-serif", direction: T.dir, transition: "background 0.3s, color 0.3s"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;900&family=Playfair+Display:wght@700;900&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        :root{${Object.entries(css).map(([k,v]) => `${k}:${v}`).join(';')}}
        body{font-family:'Cairo',sans-serif;}
        ::-webkit-scrollbar{width:4px;}
        ::-webkit-scrollbar-thumb{background:var(--accent);border-radius:4px;}
        input,select{font-family:'Cairo',sans-serif;}
        .pcard{transition:transform 0.25s ease,box-shadow 0.25s ease;}
        .pcard:hover{transform:translateY(-4px);}
        .abtn{transition:all 0.18s ease;}
        .abtn:hover{filter:brightness(1.1);transform:scale(1.03);}
        @keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
        @keyframes slideDown{from{opacity:0;transform:translateY(-12px)}to{opacity:1;transform:translateY(0)}}
        @keyframes slideLeft{from{opacity:0;transform:translateX(100%)}to{opacity:1;transform:translateX(0)}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.5}}
        .notif{animation:slideDown 0.3s ease;}
        .canim{animation:fadeUp 0.4s ease both;}
        .cart-drawer{animation:slideLeft 0.3s ease;}
        .modal-inner{animation:fadeUp 0.3s ease;}
        @media(max-width:640px){.hide-mobile{display:none!important;}.grid-products{grid-template-columns:1fr 1fr!important;}}
        @media(min-width:641px){.show-mobile{display:none!important;}}
      `}</style>

      {/* Notification */}
      {notif && (
        <div className="notif" style={{position:"fixed", bottom:20, left:"50%", transform:"translateX(-50%)", zIndex:9999, background:"var(--accent)", color:"#fff", padding:"12px 24px", borderRadius:40, fontWeight:700, fontSize:14, boxShadow:"0 6px 24px rgba(0,0,0,0.3)", maxWidth:"90vw", whiteSpace:"normal", textAlign:"center"}}>
          {notif}
        </div>
      )}

      {/* Cart Drawer (مختصر للطول) - يمكنك استخدام الكود السابق كاملاً */}
      {cartOpen && (
        <div style={{position:"fixed", inset:0, zIndex:1000}}>
          <div onClick={()=>setCartOpen(false)} style={{position:"absolute", inset:0, background:"rgba(0,0,0,0.55)", backdropFilter:"blur(4px)"}}/>
          <div className="cart-drawer" style={{position:"absolute", [isAr?"right":"left"]:0, top:0, bottom:0, width:"min(380px,92vw)", background:"var(--card)", display:"flex", flexDirection:"column"}}>
            <div style={{padding:"20px 18px", borderBottom:`1px solid var(--border)`, display:"flex", justifyContent:"space-between"}}>
              <span style={{fontWeight:800}}>🛒 {T.cartTitle} ({cartCount})</span>
              <button onClick={()=>setCartOpen(false)}>✕</button>
            </div>
            <div style={{flex:1, overflowY:"auto", padding:16}}>
              {cart.length===0 ? <p>{T.cartEmpty}</p> : cart.map(item=>(
                <div key={item.id} style={{display:"flex", justifyContent:"space-between", marginBottom:12}}>
                  <div><span>{isAr?item.nameAr:item.nameEn}</span> x{item.qty}</div>
                  <div>{item.price*item.qty} {T.currency}</div>
                  <button onClick={()=>updateQty(item.id,-1)}>-</button>
                  <button onClick={()=>updateQty(item.id,1)}>+</button>
                  <button onClick={()=>removeFromCart(item.id)}>🗑</button>
                </div>
              ))}
            </div>
            <div style={{padding:16}}>
              <div>الإجمالي: {cartTotal} {T.currency}</div>
              {discountApplied.percent > 0 && <div>الخصم: {discountApplied.percent}%</div>}
              <div>الإجمالي بعد الخصم: {finalTotal} {T.currency}</div>
              <div style={{display:"flex", gap:8, marginTop:8}}>
                <input placeholder={T.discountCode} value={discountCodeInput} onChange={e=>setDiscountCodeInput(e.target.value)} />
                <button onClick={()=>applyDiscountCode(discountCodeInput)}>{T.apply}</button>
              </div>
              <button className="abtn" onClick={handleCheckout} style={{marginTop:16, background:"var(--accent)", padding:12, width:"100%", borderRadius:12, color:"#fff"}}>{T.checkout}</button>
            </div>
          </div>
        </div>
      )}

      {/* Checkout Form Modal */}
      {showCheckoutForm && (
        <div style={{position:"fixed", inset:0, zIndex:1001, background:"rgba(0,0,0,0.7)", display:"flex", alignItems:"center", justifyContent:"center"}}>
          <div style={{background:"var(--card)", padding:24, borderRadius:24, width:"90%", maxWidth:500, maxHeight:"80vh", overflowY:"auto"}}>
            <h3>{T.customerInfo}</h3>
            <input placeholder={T.name} className="admin-input" style={{marginBottom:8}} value={customerForm.name} onChange={e=>setCustomerForm({...customerForm, name:e.target.value})} />
            <input placeholder={T.phone} className="admin-input" style={{marginBottom:8}} value={customerForm.phone} onChange={e=>setCustomerForm({...customerForm, phone:e.target.value})} />
            <select className="admin-input" style={{marginBottom:8}} value={customerForm.governorate} onChange={e=>setCustomerForm({...customerForm, governorate:e.target.value, area:""})}>
              <option value="">{T.governorate}</option>
              {Object.keys(kuwaitAreas).map(g => <option key={g}>{g}</option>)}
            </select>
            <select className="admin-input" style={{marginBottom:8}} value={customerForm.area} onChange={e=>setCustomerForm({...customerForm, area:e.target.value})} disabled={!customerForm.governorate}>
              <option value="">{T.area}</option>
              {customerForm.governorate && kuwaitAreas[customerForm.governorate]?.map(a => <option key={a}>{a}</option>)}
            </select>
            <input placeholder={T.block} className="admin-input" style={{marginBottom:8}} value={customerForm.block} onChange={e=>setCustomerForm({...customerForm, block:e.target.value})} />
            <input placeholder={T.street} className="admin-input" style={{marginBottom:8}} value={customerForm.street} onChange={e=>setCustomerForm({...customerForm, street:e.target.value})} />
            <input placeholder={T.houseNo} className="admin-input" style={{marginBottom:8}} value={customerForm.houseNo} onChange={e=>setCustomerForm({...customerForm, houseNo:e.target.value})} />
            <input placeholder={T.landmark} className="admin-input" style={{marginBottom:8}} value={customerForm.landmark} onChange={e=>setCustomerForm({...customerForm, landmark:e.target.value})} />
            <textarea placeholder={T.deliveryNote} className="admin-input" style={{marginBottom:16}} value={customerForm.deliveryNote} onChange={e=>setCustomerForm({...customerForm, deliveryNote:e.target.value})} />
            <div style={{display:"flex", gap:8}}>
              <button className="admin-button" onClick={placeOrder}>{T.placeOrder}</button>
              <button className="admin-button-secondary" onClick={()=>setShowCheckoutForm(false)}>{T.close}</button>
            </div>
          </div>
        </div>
      )}

      {/* Compare Modal */}
      {showCompareModal && compareList.length > 0 && (
        <div style={{position:"fixed", inset:0, zIndex:1002, background:"rgba(0,0,0,0.7)", display:"flex", alignItems:"center", justifyContent:"center"}}>
          <div style={{background:"var(--card)", padding:24, borderRadius:24, width:"90%", maxWidth:800, maxHeight:"80vh", overflowY:"auto"}}>
            <h3>{T.compareTitle}</h3>
            <div style={{display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:16}}>
              {compareList.map(p => (
                <div key={p.id} style={{border:`1px solid var(--border)`, borderRadius:16, padding:16}}>
                  <div style={{fontSize:48, textAlign:"center"}}>{p.emoji}</div>
                  <h4>{isAr ? p.nameAr : p.nameEn}</h4>
                  <p><strong>{T.price}:</strong> {p.price} {T.currency}</p>
                  <p><strong>{T.rating}:</strong> {p.rating} ★</p>
                  <p><strong>{T.specs}:</strong></p>
                  <ul>{p.specs.map(([k,v]) => <li key={k}>{k}: {v}</li>)}</ul>
                  <button onClick={()=>removeCompare(p.id)}>{T.removeCompare}</button>
                </div>
              ))}
            </div>
            <button onClick={()=>setShowCompareModal(false)} style={{marginTop:16}}>{T.close}</button>
          </div>
        </div>
      )}

      {/* Header */}
      <header style={{position:"sticky", top:0, zIndex:100, background:dark?"rgba(10,15,13,0.95)":"rgba(245,247,245,0.95)", backdropFilter:"blur(16px)", borderBottom:`1px solid var(--border)`, padding:"0 16px"}}>
        <div style={{maxWidth:1280, margin:"0 auto", height:60, display:"flex", alignItems:"center", gap:12}}>
          <Logo dark={dark}/>
          <div className="hide-mobile" style={{flex:1, maxWidth:420}}>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder={T.search} style={{width:"100%", padding:"9px 40px", background:"var(--input)", border:`1.5px solid var(--border)`, borderRadius:12}}/>
          </div>
          <div style={{display:"flex", alignItems:"center", gap:8, marginRight:isAr?"auto":"0"}}>
            <button onClick={()=>setDark(d=>!d)} style={{background:"var(--hover)", borderRadius:20, padding:"6px 12px"}}>{dark?"☀️":"🌙"}</button>
            <button onClick={()=>{setLang(l=>l==="ar"?"en":"ar"); setCat(0);}} style={{background:"var(--hover)", borderRadius:20, padding:"6px 12px"}}>{isAr?"EN":"ع"}</button>
            <button className="hide-mobile" onClick={()=>{}}>{T.login}</button>
            <button onClick={() => setWishlistOpen(true)} style={{position:"relative"}}>🤍{wishlist.length>0 && <span style={{position:"absolute", top:-4, right:-4, background:"#e53e3e", borderRadius:"50%", width:16, height:16, fontSize:10, color:"#fff"}}>{wishlist.length}</span>}</button>
            <button onClick={()=>setCartOpen(true)} style={{background:"var(--accent)", padding:"8px 14px", borderRadius:12, color:"#fff"}}>🛒{cartCount>0 && <span style={{marginLeft:4}}>{cartCount}</span>}</button>
            <button onClick={() => setIsAdmin(!isAdmin)} style={{background:"var(--hover)", padding:"6px 12px", borderRadius:20}}>👑 {isAdmin ? "Store" : "Admin"}</button>
            {compareList.length > 0 && <button onClick={()=>setShowCompareModal(true)} style={{background:"var(--accent)", padding:"6px 12px", borderRadius:20, color:"#fff"}}>🔄 {compareList.length}/2</button>}
          </div>
        </div>
        <div className="show-mobile" style={{padding:"0 0 10px"}}>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder={T.search} style={{width:"100%", padding:"9px 16px", background:"var(--input)", borderRadius:12}}/>
        </div>
      </header>

      {/* Hero Banner */}
      <HeroBanner ref={productsRef} lang={lang} isDarkMode={dark} onShopNow={scrollToProducts} />

      {/* Main Products Section */}
      <main ref={productsRef} style={{maxWidth:1280, margin:"0 auto", padding:"24px 16px"}}>
        <div className="cats-scroll" style={{display:"flex", gap:8, flexWrap:"wrap", marginBottom:16}}>
          {T.cats.map((c,i)=>(
            <button key={c} onClick={()=>setCat(i)} style={{padding:"8px 16px", borderRadius:20, background:cat===i?"var(--accent)":"var(--card)", color:cat===i?"#fff":"var(--text2)"}}>
              {c}
            </button>
          ))}
        </div>
        <div style={{display:"flex", justifyContent:"space-between", marginBottom:18}}>
          <span>{T.results(filtered.length)}</span>
          <select value={sort} onChange={e=>setSort(e.target.value)} style={{padding:"7px 14px", background:"var(--card)", borderRadius:10}}>
            {T.sorts.map(([val,label])=><option key={val} value={val}>{label}</option>)}
          </select>
        </div>
        {loading ? (
          <div className="grid-products" style={{display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))", gap:16}}>
            {[...Array(8)].map((_,i) => <ProductSkeleton key={i} />)}
          </div>
        ) : filtered.length === 0 ? (
          <div style={{textAlign:"center", padding:60}}>🔍 {T.noResults}<br/>{T.noResultsSub}</div>
        ) : (
          <div className="grid-products" style={{display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))", gap:16}}>
            {filtered.map(p => (
              <ProductCard key={p.id} product={p} isAr={isAr} T={T} addToCart={addToCart} toggleWish={toggleWish} wishlist={wishlist} openModal={setProduct} addToCompare={addToCompare} isCompared={compareList.some(c=>c.id===p.id)} />
            ))}
          </div>
        )}
        {/* Features (شحن مجاني تم إزالته، فقط ضمان ودفع آمن) */}
        <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:12, marginTop:48}}>
          {T.feats.map(f=> <div key={f.t} style={{background:"var(--card)", borderRadius:14, padding:"18px", textAlign:"center"}}><div style={{fontSize:28}}>{f.icon}</div><p>{f.t}</p><small>{f.s}</small></div>)}
        </div>
      </main>

      {/* Footer */}
      <footer style={{background:dark?"#060e09":"#0f1a14", padding:"40px 16px 24px", direction:T.dir}}>
        <div style={{maxWidth:1280, margin:"0 auto"}}>
          <div className="footer-grid" style={{display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))", gap:28, marginBottom:36, paddingBottom:28, borderBottom:"1px solid rgba(255,255,255,0.08)"}}>
            <div><Logo dark={true}/><p style={{color:"#5a8a6a", fontSize:13, marginTop:10}}>{T.footerDesc}</p></div>
            {T.footerLinks.map(col=>(
              <div key={col.h}>
                <p style={{color:"#fff", fontWeight:800, marginBottom:12}}>{col.h}</p>
                {col.l.map(l=> <p key={l} style={{color:"#4a7a5a", fontSize:13, marginBottom:8, cursor:"pointer"}} onClick={()=>handleFooterLink(l)}>{l}</p>)}
              </div>
            ))}
          </div>
          <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap"}}>
            <p style={{color:"#2d5a3d", fontSize:12}}>{T.copy}</p>
            <p style={{color:"#2d5a3d", fontSize:12}}>🇰🇼 Kuwait</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
