const STORAGE_KEY = "tm_lang";

const translations = {
  en: {
    "nav.home": "Home",
    "nav.products": "Products",
    "nav.sellers": "Sellers",
    "nav.wishlist": "Wishlist",
    "nav.dashboard": "Dashboard",
    "nav.inquiry": "Inquiry",
    "nav.auth": "Login / Signup",
    "nav.about": "About",
    "common.language": "Language",
    "common.english": "English",
    "common.hindi": "Hindi",
    "common.search": "Search",
    "common.category": "Category",
    "common.sort": "Sort",
    "common.priceLowHigh": "Price: Low to High",
    "common.priceHighLow": "Price: High to Low",
    "common.nameAZ": "Name: A → Z",
    "common.viewDetails": "View details",
    "common.addWishlist": "Add to wishlist",
    "common.removeWishlist": "Remove",
    "common.inquireNow": "Inquire now",
    "footer.tagline": "A hosiery product aggregator connecting buyers and verified sellers.",
    "footer.quickLinks": "Quick links",
    "footer.contact": "Contact",
    "footer.contactText": "For partnerships and bulk sourcing, reach out to our team.",
    "footer.emailLabel": "Email",
    "footer.phoneLabel": "Phone",
    "footer.locationLabel": "Location",
    "footer.locationText": "India • Buyer & Seller network",

    "home.kicker": "Textile Marketplace",
    "home.title": "Source hosiery products at scale — with clarity and trust.",
    "home.subtitle":
      "Compare products, check MOQ and fabric details, and contact sellers faster through a structured inquiry flow.",
    "home.ctaBrowse": "Browse products",
    "home.ctaInquiry": "Create an inquiry",
    "home.featuredTitle": "Featured products",
    "home.featuredNote": "Handpicked listings from active sellers.",
    "home.categoriesTitle": "Popular categories",
    "home.howTitle": "How it works",
    "home.whyTitle": "Why choose us",
    "home.testimonialsTitle": "Trusted by sourcing teams",
    "home.ctaTitle": "Ready to source confidently?",
    "home.ctaText":
      "Build an inquiry in minutes and share requirements with verified sellers.",
    "home.ctaButton": "Start an inquiry",

    "products.title": "Products",
    "products.subtitle":
      "Search, filter, and compare MOQ, fabric, and pricing — all from one place.",

    "product.relatedTitle": "Related products",

    "sellers.title": "Sellers",
    "sellers.subtitle":
      "Browse verified manufacturers and exporters with clear ratings and product counts.",

    "seller.profileTitle": "Seller profile",
    "seller.productsTitle": "Products from this seller",

    "wishlist.title": "Wishlist",
    "wishlist.subtitle":
      "Keep shortlists for quick comparison and faster inquiries.",
    "wishlist.emptyTitle": "Your wishlist is empty",
    "wishlist.emptyText":
      "Add products from the catalog to keep a shortlist here.",

    "dashboard.title": "Dashboard",
    "dashboard.subtitle": "A compact view of your sourcing activity.",
    "dashboard.stats.orders": "Total Orders",
    "dashboard.stats.pending": "Pending Inquiries",
    "dashboard.stats.wishlist": "Wishlist Items",
    "dashboard.recentOrders": "Recent orders",
    "dashboard.recentInquiries": "Recent inquiries",

    "inquiry.title": "Inquiry",
    "inquiry.subtitle":
      "Share product requirements and get responses from sellers faster.",
    "inquiry.whyTitle": "Why Inquire Through Us",
    "inquiry.why.verifiedTitle": "Verified Sellers",
    "inquiry.why.verifiedText":
      "We list sellers with clear company details to reduce sourcing risk.",
    "inquiry.why.fastTitle": "Faster Communication",
    "inquiry.why.fastText":
      "A structured inquiry captures MOQ, fabric, and timelines upfront.",
    "inquiry.why.bulkTitle": "Bulk Pricing",
    "inquiry.why.bulkText":
      "Compare bulk-oriented listings and negotiate based on MOQ.",
    "inquiry.why.exportTitle": "Export Support",
    "inquiry.why.exportText":
      "Export-ready sellers and clear documentation expectations.",
    "inquiry.why.secureTitle": "Secure Process",
    "inquiry.why.secureText":
      "Keep your inquiry details organized and track responses.",

    "auth.title": "Login / Signup",
    "auth.subtitle":
      "Save wishlists and manage inquiries with a simple account.",
    "auth.loginTab": "Login",
    "auth.signupTab": "Signup",

    "about.title": "About Textile Marketplace",
    "about.subtitle":
      "We help buyers discover hosiery products and connect with sellers through clear product data and a reliable inquiry workflow.",
  },
  hi: {
    "nav.home": "होम",
    "nav.products": "प्रोडक्ट्स",
    "nav.sellers": "सेलर्स",
    "nav.wishlist": "विशलिस्ट",
    "nav.dashboard": "डैशबोर्ड",
    "nav.inquiry": "इंक्वायरी",
    "nav.auth": "लॉगिन / साइनअप",
    "nav.about": "हमारे बारे में",
    "common.language": "भाषा",
    "common.english": "अंग्रेज़ी",
    "common.hindi": "हिंदी",
    "common.search": "खोजें",
    "common.category": "श्रेणी",
    "common.sort": "सॉर्ट",
    "common.priceLowHigh": "कीमत: कम से ज़्यादा",
    "common.priceHighLow": "कीमत: ज़्यादा से कम",
    "common.nameAZ": "नाम: A → Z",
    "common.viewDetails": "विवरण देखें",
    "common.addWishlist": "विशलिस्ट में जोड़ें",
    "common.removeWishlist": "हटाएँ",
    "common.inquireNow": "इंक्वायरी करें",
    "footer.tagline": "खरीदारों और सत्यापित सेलर्स को जोड़ने वाला होज़री एग्रीगेटर।",
    "footer.quickLinks": "क्विक लिंक",
    "footer.contact": "संपर्क",
    "footer.contactText":
      "पार्टनरशिप और बल्क सोर्सिंग के लिए हमारी टीम से संपर्क करें।",
    "footer.emailLabel": "ईमेल",
    "footer.phoneLabel": "फोन",
    "footer.locationLabel": "लोकेशन",
    "footer.locationText": "भारत • खरीदार और सेलर नेटवर्क",

    "home.kicker": "टेक्सटाइल मार्केटप्लेस",
    "home.title": "बल्क में होज़री प्रोडक्ट्स सोर्स करें — भरोसे के साथ।",
    "home.subtitle":
      "प्रोडक्ट्स की तुलना करें, MOQ और फैब्रिक देखें, और संरचित इंक्वायरी के ज़रिए सेलर्स से जल्दी बात करें।",
    "home.ctaBrowse": "प्रोडक्ट्स देखें",
    "home.ctaInquiry": "इंक्वायरी बनाएँ",
    "home.featuredTitle": "फीचर्ड प्रोडक्ट्स",
    "home.featuredNote": "एक्टिव सेलर्स की चुनी हुई लिस्टिंग।",
    "home.categoriesTitle": "लोकप्रिय श्रेणियाँ",
    "home.howTitle": "यह कैसे काम करता है",
    "home.whyTitle": "हमें क्यों चुनें",
    "home.testimonialsTitle": "सोर्सिंग टीमों का भरोसा",
    "home.ctaTitle": "कॉन्फिडेंटली सोर्स करने के लिए तैयार हैं?",
    "home.ctaText":
      "कुछ ही मिनटों में इंक्वायरी बनाएँ और आवश्यकताएँ सेलर्स के साथ शेयर करें।",
    "home.ctaButton": "इंक्वायरी शुरू करें",

    "products.title": "प्रोडक्ट्स",
    "products.subtitle":
      "सर्च करें, फ़िल्टर करें और MOQ, फैब्रिक व कीमत की तुलना करें।",

    "product.relatedTitle": "संबंधित प्रोडक्ट्स",

    "sellers.title": "सेलर्स",
    "sellers.subtitle":
      "रेटिंग और प्रोडक्ट काउंट के साथ सत्यापित मैन्युफैक्चरर्स/एक्सपोर्टर्स देखें।",

    "seller.profileTitle": "सेलर प्रोफ़ाइल",
    "seller.productsTitle": "इस सेलर के प्रोडक्ट्स",

    "wishlist.title": "विशलिस्ट",
    "wishlist.subtitle":
      "जल्दी तुलना और तेज़ इंक्वायरी के लिए शॉर्टलिस्ट सेव करें।",
    "wishlist.emptyTitle": "आपकी विशलिस्ट खाली है",
    "wishlist.emptyText":
      "कैटलॉग से प्रोडक्ट्स जोड़कर यहाँ शॉर्टलिस्ट बनाएँ।",

    "dashboard.title": "डैशबोर्ड",
    "dashboard.subtitle": "आपकी सोर्सिंग एक्टिविटी का कॉम्पैक्ट व्यू।",
    "dashboard.stats.orders": "कुल ऑर्डर्स",
    "dashboard.stats.pending": "पेंडिंग इंक्वायरी",
    "dashboard.stats.wishlist": "विशलिस्ट आइटम्स",
    "dashboard.recentOrders": "हाल के ऑर्डर्स",
    "dashboard.recentInquiries": "हाल की इंक्वायरी",

    "inquiry.title": "इंक्वायरी",
    "inquiry.subtitle":
      "प्रोडक्ट आवश्यकताएँ शेयर करें और सेलर्स से तेज़ जवाब पाएँ।",
    "inquiry.whyTitle": "हमारे माध्यम से इंक्वायरी क्यों",
    "inquiry.why.verifiedTitle": "सत्यापित सेलर्स",
    "inquiry.why.verifiedText":
      "स्पष्ट कंपनी जानकारी वाले सेलर्स से सोर्सिंग रिस्क कम होता है।",
    "inquiry.why.fastTitle": "तेज़ कम्युनिकेशन",
    "inquiry.why.fastText":
      "संरचित फॉर्म MOQ, फैब्रिक और टाइमलाइन पहले ही कैप्चर करता है।",
    "inquiry.why.bulkTitle": "बल्क प्राइसिंग",
    "inquiry.why.bulkText":
      "MOQ के आधार पर बल्क-ओरिएंटेड लिस्टिंग की तुलना करें।",
    "inquiry.why.exportTitle": "एक्सपोर्ट सपोर्ट",
    "inquiry.why.exportText":
      "एक्सपोर्ट-रेडी सेलर्स और डॉक्यूमेंटेशन अपेक्षाएँ स्पष्ट।",
    "inquiry.why.secureTitle": "सिक्योर प्रोसेस",
    "inquiry.why.secureText":
      "इंक्वायरी डिटेल्स व्यवस्थित रखें और रिस्पॉन्स ट्रैक करें।",

    "auth.title": "लॉगिन / साइनअप",
    "auth.subtitle":
      "विशलिस्ट सेव करें और इंक्वायरी मैनेज करने के लिए अकाउंट बनाएं।",
    "auth.loginTab": "लॉगिन",
    "auth.signupTab": "साइनअप",

    "about.title": "टेक्सटाइल मार्केटप्लेस के बारे में",
    "about.subtitle":
      "हम खरीदारों को होज़री प्रोडक्ट्स खोजने और सेलर्स से कनेक्ट होने में मदद करते हैं — साफ़ डेटा और भरोसेमंद इंक्वायरी वर्कफ़्लो के साथ।",
  },
};

export function getLanguage() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === "hi" ? "hi" : "en";
}

export function setLanguage(lang) {
  localStorage.setItem(STORAGE_KEY, lang === "hi" ? "hi" : "en");
}

export function t(key, lang = getLanguage()) {
  return translations[lang]?.[key] ?? translations.en[key] ?? key;
}

export function applyTranslations(root = document) {
  const lang = getLanguage();
  root.documentElement?.setAttribute?.("lang", lang);

  root.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const text = t(key, lang);
    el.textContent = text;
  });

  root.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    const text = t(key, lang);
    el.setAttribute("placeholder", text);
  });

  root.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    el.setAttribute("aria-label", t(key, lang));
  });
}

