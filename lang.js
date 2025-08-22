// lang.js
const translations = {
  en: {
    siteName: "🌾 Harvestly",
    freshProducts: "Fresh Products",
    uploadProducts: "Upload Products",
    cart: "🛒Cart",
    addToCart: "Add to Cart",
    price: "Price",
    quantity: "Quantity",
    total: "Total",
    checkout: "Checkout",
    uploadImage: "Upload Image",
    submitBtn: "Submit",
    productName: "Product Name",
    productCategory: "Product Category",
    uploadTitle: "Upload Your Products",
    email: "Email Address",
    password: "Password",
    login: "Login",
    searchPlaceholder: "Search for fresh produce",
    searchBtn: "Search",
    bannerTitle: "Freshness delivered, straight from the fields.",
    bannerSubtitle: "Connecting farmers with families, one basket at a time.",
    tomato: "Tomato",
    potato: "Potato",
    onion: "Onion",
    milk: "Milk",
    paneer: "Paneer",
    curd: "Curd",
    apples: "Apples",
    bananas: "Bananas",
    mangos: "Mangos",
    paddy_bag: "Paddy Bag",
    black_grams: "Black Grams",
    mirchi: "Mirchi",
    carrots: "Carrots",
    grapes: "Grapes",
    watermelon: "Watermelon"
  },
  te: {
    siteName: "🌾 హార్వెస్ట్‌లీ",
    freshProducts: "తాజా ఉత్పత్తులు",
    uploadProducts: "ఉత్పత్తులు అప్‌లోడ్ చేయండి",
    cart: "🛒కార్ట్",
    addToCart: "కార్ట్‌లో జోడించు",
    price: "ధర",
    quantity: "పరిమాణం",
    total: "మొత్తం",
    checkout: "చెల్లింపు",
    uploadImage: "చిత్రాన్ని అప్‌లోడ్ చేయండి",
    submitBtn: "కొనసాగించు",
    productName: "ఉత్పత్తి పేరు",
    productCategory: "ఉత్పత్తి వర్గం",
    uploadTitle: "మీ ఉత్పత్తులను అప్‌లోడ్ చేయండి",
    email: "ఇమెయిల్ చిరునామా",
    password: "పాస్వర్డ్",
    login: "లాగిన్",
    searchPlaceholder: "తాజా ఉత్పత్తులను శోధించండి",
    searchBtn: "శోధన",
    bannerTitle: "తాజా ఉత్పత్తులు, నేరుగా పొలాల నుండి.",
    bannerSubtitle: "కార్యకర్తలను కుటుంబాలతో కలుపుతుంది, ఒక బాస్కెట్‌లో ఒకసారి.",
    tomato: "టమోటా",
    potato: "బంగాళాదుంపలు",
    onion: "ఉల్లిపాయలు",
    milk: "పాలు",
    paneer: "పనీర్",
    curd: "పెరుగు",
    apples: "ఆపిల్స్",
    bananas: "అరటిపండ్లు",
    mangos: "మామిడిపండ్లు",
    paddy_bag: "వరి బస్తా",
    black_grams: "మినుములు",
    mirchi: "మిర్చి",
    carrots: "కారెట్‌లు",
    grapes: "ద్రాక్ష",
    watermelon: "పుచ్చకాయ"
  }
};

function changeLanguage(lang) {
  localStorage.setItem("lang", lang); // save user preference
  document.querySelectorAll("[data-key]").forEach(el => {
    let key = el.getAttribute("data-key");
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
}


document.addEventListener("DOMContentLoaded", () => {
  let savedLang = localStorage.getItem("lang") || "en";
  changeLanguage(savedLang);

  document.querySelectorAll(".lang-select").forEach(item => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      let lang = e.target.getAttribute("data-lang");
      changeLanguage(lang);
    });
  });
});
