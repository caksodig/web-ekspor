export const COMPANY_INFO = {
  name: "Indonesian Premium Exports",
  tagline: "Authentic Indonesian Agricultural Excellence",
  description: "Premium vanilla and mangosteen exports from Indonesia to international markets",
  email: "info@indonesianexports.com",
  phone: "+62 21 1234 5678",
  whatsapp: "+62 812 3456 7890",
  address: "Jakarta, Indonesia",
} as const

export const PRODUCTS = [
  {
    id: "vanilla",
    name: "Premium Vanilla",
    nameId: "Vanili Premium",
    description:
      "High-quality Indonesian vanilla beans with rich, complex flavor profile perfect for international culinary applications.",
    descriptionId:
      "Biji vanili Indonesia berkualitas tinggi dengan profil rasa yang kaya dan kompleks, sempurna untuk aplikasi kuliner internasional.",
    image: "/premium-indonesian-vanilla-beans.png",
    features: ["Grade A Quality", "Moisture Content 25-30%", "Length 15-20cm", "Organic Certified"],
    featuresId: ["Kualitas Grade A", "Kadar Air 25-30%", "Panjang 15-20cm", "Bersertifikat Organik"],
    price: "Contact for pricing",
    priceId: "Hubungi untuk harga",
  },
  {
    id: "mangosteen",
    name: "Fresh Mangosteen",
    nameId: "Manggis Segar",
    description: "The queen of fruits - fresh mangosteen with sweet, tangy flavor and numerous health benefits.",
    descriptionId: "Ratu buah - manggis segar dengan rasa manis asam dan berbagai manfaat kesehatan.",
    image: "/fresh-mangosteen-indonesia.png",
    features: ["Premium Grade", "Fresh Harvest", "Rich in Antioxidants", "Export Quality"],
    featuresId: ["Grade Premium", "Panen Segar", "Kaya Antioksidan", "Kualitas Ekspor"],
    price: "Contact for pricing",
    priceId: "Hubungi untuk harga",
  },
] as const

export const NAVIGATION = {
  en: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/products", label: "Products" },
    { href: "/contact", label: "Contact" },
  ],
  id: [
    { href: "/", label: "Beranda" },
    { href: "/about", label: "Tentang Kami" },
    { href: "/products", label: "Produk" },
    { href: "/contact", label: "Kontak" },
  ],
} as const
