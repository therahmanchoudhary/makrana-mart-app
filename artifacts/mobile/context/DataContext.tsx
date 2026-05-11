import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

export interface Category {
  id: string;
  name: string;
  icon: string;
  productCount: number;
  color: string;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  supplierId: string;
  supplierName: string;
  supplierLocation: string;
  category: string;
  subcategory: string;
  material: string;
  color: string;
  price: number;
  priceUnit: string;
  moq: number;
  moqUnit: string;
  dimensions: string;
  stock: "available" | "limited" | "out";
  deliveryDays: number;
  description: string;
  image: string;
  tags: string[];
  rating: number;
  reviewCount: number;
  isSponsored: boolean;
  isTrending: boolean;
  discount?: number;
}

export interface Supplier {
  id: string;
  businessName: string;
  ownerName: string;
  location: string;
  phone: string;
  whatsapp: string;
  email: string;
  description: string;
  yearsExp: number;
  gstNumber: string;
  isVerified: boolean;
  membershipPlan: "free" | "silver" | "gold" | "platinum";
  rating: number;
  reviewCount: number;
  responseTime: string;
  isFastResponder: boolean;
  productCount: number;
  inquiryCount: number;
  categories: string[];
  image: string;
}

export interface Inquiry {
  id: string;
  productId?: string;
  productTitle?: string;
  supplierId: string;
  supplierName: string;
  buyerName: string;
  phone: string;
  requirement: string;
  quantity: string;
  budget: string;
  location: string;
  status: "new" | "responded" | "negotiating" | "closed" | "rejected";
  createdAt: string;
  message?: string;
}

export interface RFQ {
  id: string;
  title: string;
  category: string;
  quantity: string;
  budget: string;
  location: string;
  description: string;
  deadline: string;
  postedBy: string;
  quotesCount: number;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  timestamp: string;
  type: "text" | "image";
}

export interface Conversation {
  id: string;
  supplierId: string;
  supplierName: string;
  supplierImage: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

const CATEGORIES: Category[] = [
  { id: "c1", name: "Marble Slabs", icon: "layers", productCount: 245, color: "#E8E0D5" },
  { id: "c2", name: "Granite", icon: "grid", productCount: 189, color: "#D6D3C9" },
  { id: "c3", name: "Marble Temple", icon: "home", productCount: 78, color: "#F0EBE3" },
  { id: "c4", name: "Handicrafts", icon: "feather", productCount: 134, color: "#EDE8F0" },
  { id: "c5", name: "Inlay Work", icon: "star", productCount: 56, color: "#F0E8E8" },
  { id: "c6", name: "Stone Jali", icon: "aperture", productCount: 43, color: "#E8F0EC" },
  { id: "c7", name: "Flooring", icon: "square", productCount: 167, color: "#E8EDF0" },
  { id: "c8", name: "Fountains", icon: "droplet", productCount: 32, color: "#E8F0EE" },
];

const SUPPLIERS: Supplier[] = [
  {
    id: "s1",
    businessName: "Ramesh Marble Works",
    ownerName: "Ramesh Kumar",
    location: "Makrana, Rajasthan",
    phone: "+91 9876543210",
    whatsapp: "+91 9876543210",
    email: "ramesh@marbleworks.com",
    description: "25+ years in premium Makrana white marble export. Trusted by 500+ builders and interior designers across India.",
    yearsExp: 25,
    gstNumber: "08AABCU9603R1ZX",
    isVerified: true,
    membershipPlan: "platinum",
    rating: 4.8,
    reviewCount: 312,
    responseTime: "< 1 hour",
    isFastResponder: true,
    productCount: 145,
    inquiryCount: 2800,
    categories: ["Marble Slabs", "Flooring", "Marble Temple"],
    image: "https://images.unsplash.com/photo-1582139329536-e7284fece509?w=400",
  },
  {
    id: "s2",
    businessName: "Jaipur Stone Crafts",
    ownerName: "Suresh Agarwal",
    location: "Jaipur, Rajasthan",
    phone: "+91 9876543211",
    whatsapp: "+91 9876543211",
    email: "suresh@jaipurstone.com",
    description: "Specialists in marble handicrafts, inlay work, and decorative stone articles. Exporters to 30+ countries.",
    yearsExp: 18,
    gstNumber: "08BBBCS9603R2ZY",
    isVerified: true,
    membershipPlan: "gold",
    rating: 4.6,
    reviewCount: 208,
    responseTime: "< 2 hours",
    isFastResponder: true,
    productCount: 98,
    inquiryCount: 1900,
    categories: ["Handicrafts", "Inlay Work", "Stone Jali"],
    image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400",
  },
  {
    id: "s3",
    businessName: "Bansi Granite & Marble",
    ownerName: "Bansi Lal Gupta",
    location: "Kishangarh, Rajasthan",
    phone: "+91 9876543212",
    whatsapp: "+91 9876543212",
    email: "bansi@granite.com",
    description: "Premium Black Galaxy, Absolute Black, and Indian granite supplier. Largest stock in Rajasthan.",
    yearsExp: 30,
    gstNumber: "08CCCBG9603R3ZZ",
    isVerified: true,
    membershipPlan: "gold",
    rating: 4.7,
    reviewCount: 445,
    responseTime: "< 3 hours",
    isFastResponder: false,
    productCount: 212,
    inquiryCount: 3400,
    categories: ["Granite", "Flooring"],
    image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=400",
  },
  {
    id: "s4",
    businessName: "Marble Temple Art",
    ownerName: "Dharam Chand",
    location: "Makrana, Rajasthan",
    phone: "+91 9876543213",
    whatsapp: "+91 9876543213",
    email: "dharam@templearts.com",
    description: "Custom marble temples, idols, and religious articles. Serving temples across India and abroad for 20 years.",
    yearsExp: 20,
    gstNumber: "08DDDMT9603R4ZW",
    isVerified: true,
    membershipPlan: "silver",
    rating: 4.9,
    reviewCount: 167,
    responseTime: "< 4 hours",
    isFastResponder: true,
    productCount: 64,
    inquiryCount: 890,
    categories: ["Marble Temple", "Handicrafts"],
    image: "https://images.unsplash.com/photo-1524557107873-f3a97c7b98f8?w=400",
  },
];

const PRODUCTS: Product[] = [
  {
    id: "p1",
    title: "Premium Makrana White Marble Slab",
    slug: "premium-makrana-white-marble-slab",
    supplierId: "s1",
    supplierName: "Ramesh Marble Works",
    supplierLocation: "Makrana, Rajasthan",
    category: "Marble Slabs",
    subcategory: "White Marble",
    material: "Makrana White Marble",
    color: "Pure White",
    price: 180,
    priceUnit: "per sq ft",
    moq: 100,
    moqUnit: "sq ft",
    dimensions: "Custom sizes available",
    stock: "available",
    deliveryDays: 7,
    description: "Authentic Makrana white marble, the same marble used in Taj Mahal. Premium Grade A quality with superior whiteness and durability. Perfect for flooring, walls, and countertops.",
    image: "https://images.unsplash.com/photo-1566888596782-c7f41cc184c5?w=600",
    tags: ["makrana", "white marble", "premium", "taj mahal marble"],
    rating: 4.9,
    reviewCount: 89,
    isSponsored: true,
    isTrending: true,
    discount: 10,
  },
  {
    id: "p2",
    title: "Black Galaxy Granite Slab",
    slug: "black-galaxy-granite-slab",
    supplierId: "s3",
    supplierName: "Bansi Granite & Marble",
    supplierLocation: "Kishangarh, Rajasthan",
    category: "Granite",
    subcategory: "Black Granite",
    material: "Black Galaxy Granite",
    color: "Black with Gold Speckles",
    price: 220,
    priceUnit: "per sq ft",
    moq: 50,
    moqUnit: "sq ft",
    dimensions: "120x60 cm standard, custom available",
    stock: "available",
    deliveryDays: 5,
    description: "Premium Black Galaxy granite from Andhra Pradesh. Stunning black background with golden speckles. Ideal for countertops, floors, and wall cladding.",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600",
    tags: ["black granite", "galaxy granite", "countertop"],
    rating: 4.7,
    reviewCount: 134,
    isSponsored: false,
    isTrending: true,
  },
  {
    id: "p3",
    title: "Marble White Hindu Temple (3 ft)",
    slug: "marble-white-hindu-temple-3ft",
    supplierId: "s4",
    supplierName: "Marble Temple Art",
    supplierLocation: "Makrana, Rajasthan",
    category: "Marble Temple",
    subcategory: "Home Temple",
    material: "Makrana White Marble",
    color: "Pure White",
    price: 45000,
    priceUnit: "per piece",
    moq: 1,
    moqUnit: "piece",
    dimensions: "3 ft height x 2 ft width",
    stock: "available",
    deliveryDays: 30,
    description: "Handcrafted marble temple with intricate carvings. 3 feet height, suitable for home pooja room. Made from premium Makrana white marble by skilled artisans.",
    image: "https://images.unsplash.com/photo-1524557107873-f3a97c7b98f8?w=600",
    tags: ["marble temple", "pooja ghar", "handcrafted", "religious"],
    rating: 4.9,
    reviewCount: 56,
    isSponsored: false,
    isTrending: false,
  },
  {
    id: "p4",
    title: "Pietra Dura Marble Inlay Tabletop",
    slug: "pietra-dura-marble-inlay-tabletop",
    supplierId: "s2",
    supplierName: "Jaipur Stone Crafts",
    supplierLocation: "Jaipur, Rajasthan",
    category: "Inlay Work",
    subcategory: "Tabletop",
    material: "White Marble with Semi-precious Stones",
    color: "White with Multicolor Inlay",
    price: 8500,
    priceUnit: "per piece",
    moq: 5,
    moqUnit: "pieces",
    dimensions: "24 inch round, custom available",
    stock: "limited",
    deliveryDays: 21,
    description: "Traditional Mughal-style pietra dura inlay work. Floral patterns with lapis lazuli, malachite, and mother of pearl. Museum quality craftsmanship.",
    image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=600",
    tags: ["inlay work", "pietra dura", "mughal art", "semi precious stones"],
    rating: 4.8,
    reviewCount: 43,
    isSponsored: true,
    isTrending: true,
    discount: 5,
  },
  {
    id: "p5",
    title: "Katni Marble Flooring Tiles",
    slug: "katni-marble-flooring-tiles",
    supplierId: "s1",
    supplierName: "Ramesh Marble Works",
    supplierLocation: "Makrana, Rajasthan",
    category: "Flooring",
    subcategory: "Marble Tiles",
    material: "Katni Beige Marble",
    color: "Beige with Brown Veins",
    price: 95,
    priceUnit: "per sq ft",
    moq: 200,
    moqUnit: "sq ft",
    dimensions: "24x24 inches, 18x18 inches",
    stock: "available",
    deliveryDays: 10,
    description: "Premium Katni marble from Madhya Pradesh. Warm beige tone with natural brown veining. Polished to high gloss finish. Excellent for living rooms and halls.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600",
    tags: ["katni marble", "beige marble", "flooring tiles"],
    rating: 4.5,
    reviewCount: 210,
    isSponsored: false,
    isTrending: false,
  },
  {
    id: "p6",
    title: "Marble Stone Jali Screen Panel",
    slug: "marble-stone-jali-screen-panel",
    supplierId: "s2",
    supplierName: "Jaipur Stone Crafts",
    supplierLocation: "Jaipur, Rajasthan",
    category: "Stone Jali",
    subcategory: "Decorative Panel",
    material: "White Marble",
    color: "Pure White",
    price: 3200,
    priceUnit: "per sq ft",
    moq: 10,
    moqUnit: "sq ft",
    dimensions: "Custom sizes available",
    stock: "available",
    deliveryDays: 25,
    description: "Handcarved marble jali (lattice) screen panels. Geometric and floral designs available. Perfect for interior partitions, balcony railings, and architectural features.",
    image: "https://images.unsplash.com/photo-1504507926084-34cf0b939964?w=600",
    tags: ["stone jali", "marble screen", "carved marble", "architectural"],
    rating: 4.7,
    reviewCount: 38,
    isSponsored: false,
    isTrending: true,
  },
  {
    id: "p7",
    title: "Marble Elephant Statue Pair",
    slug: "marble-elephant-statue-pair",
    supplierId: "s2",
    supplierName: "Jaipur Stone Crafts",
    supplierLocation: "Jaipur, Rajasthan",
    category: "Handicrafts",
    subcategory: "Animal Figurines",
    material: "Makrana White Marble",
    color: "White",
    price: 12000,
    priceUnit: "per pair",
    moq: 2,
    moqUnit: "pieces",
    dimensions: "12 inches height",
    stock: "available",
    deliveryDays: 14,
    description: "Hand-carved marble elephant pair. Intricate detail work by master craftsmen. Auspicious Ganesha elephant design with natural stone finish.",
    image: "https://images.unsplash.com/photo-1584283766114-2c96e76db09f?w=600",
    tags: ["marble elephant", "handicrafts", "decorative", "gift"],
    rating: 4.6,
    reviewCount: 72,
    isSponsored: false,
    isTrending: false,
  },
  {
    id: "p8",
    title: "Marble Fountain with Basin",
    slug: "marble-fountain-with-basin",
    supplierId: "s1",
    supplierName: "Ramesh Marble Works",
    supplierLocation: "Makrana, Rajasthan",
    category: "Fountains",
    subcategory: "Garden Fountain",
    material: "Makrana Marble",
    color: "White",
    price: 85000,
    priceUnit: "per piece",
    moq: 1,
    moqUnit: "piece",
    dimensions: "4 ft height x 3 ft diameter",
    stock: "limited",
    deliveryDays: 45,
    description: "Magnificent marble garden fountain. Multi-tiered design with hand-carved floral motifs. Complete with pump and basin. Perfect for hotels, resorts, and luxury homes.",
    image: "https://images.unsplash.com/photo-1564507302-4a1ff4a4a5ed?w=600",
    tags: ["marble fountain", "garden", "hotel", "luxury"],
    rating: 4.9,
    reviewCount: 24,
    isSponsored: true,
    isTrending: false,
  },
];

const RFQS: RFQ[] = [
  {
    id: "r1",
    title: "Need 500 sq ft Makrana White Marble for Villa",
    category: "Marble Slabs",
    quantity: "500 sq ft",
    budget: "₹1,00,000 - ₹1,50,000",
    location: "Mumbai, Maharashtra",
    description: "Looking for Grade A Makrana white marble for luxury villa flooring. Need polished finish with minimum 18mm thickness. Delivery required within 30 days.",
    deadline: "2026-06-15",
    postedBy: "Raj Builders",
    quotesCount: 12,
    createdAt: "2026-05-10",
  },
  {
    id: "r2",
    title: "Bulk Order: Black Granite for Commercial Complex",
    category: "Granite",
    quantity: "2000 sq ft",
    budget: "₹5,00,000+",
    location: "Pune, Maharashtra",
    description: "Require black granite for 5-floor commercial building lobby and corridors. Consistent quality required. Open to Black Galaxy, Absolute Black, or similar.",
    deadline: "2026-06-30",
    postedBy: "Shree Constructions",
    quotesCount: 8,
    createdAt: "2026-05-09",
  },
  {
    id: "r3",
    title: "Marble Temples for Religious Trust - 10 Pieces",
    category: "Marble Temple",
    quantity: "10 pieces",
    budget: "₹4,00,000 - ₹6,00,000",
    location: "Vrindavan, UP",
    description: "Religious trust needs 10 marble temples (4 ft each) for new temple complex. Intricate carvings with deity niches required. Quality and craftsmanship is priority.",
    deadline: "2026-07-01",
    postedBy: "Shri Radha Temple Trust",
    quotesCount: 5,
    createdAt: "2026-05-08",
  },
  {
    id: "r4",
    title: "Inlay Work Dining Table Tops - Hotel Order",
    category: "Inlay Work",
    quantity: "50 pieces",
    budget: "₹3,00,000 - ₹5,00,000",
    location: "Jaipur, Rajasthan",
    description: "5-star hotel needs 50 inlay marble tabletops for restaurant. Round 24-inch diameter. Traditional Mughal floral patterns preferred. Export quality required.",
    deadline: "2026-06-20",
    postedBy: "Heritage Palace Hotel",
    quotesCount: 18,
    createdAt: "2026-05-07",
  },
];

const CONVERSATIONS: Conversation[] = [
  {
    id: "conv1",
    supplierId: "s1",
    supplierName: "Ramesh Marble Works",
    supplierImage: "https://images.unsplash.com/photo-1582139329536-e7284fece509?w=200",
    lastMessage: "Yes, we can provide Grade A quality with custom dimensions. When do you need the delivery?",
    lastMessageTime: "10:30 AM",
    unreadCount: 2,
  },
  {
    id: "conv2",
    supplierId: "s2",
    supplierName: "Jaipur Stone Crafts",
    supplierImage: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=200",
    lastMessage: "Our inlay work is handmade by skilled artisans. Here are some catalog photos.",
    lastMessageTime: "Yesterday",
    unreadCount: 0,
  },
  {
    id: "conv3",
    supplierId: "s4",
    supplierName: "Marble Temple Art",
    supplierImage: "https://images.unsplash.com/photo-1524557107873-f3a97c7b98f8?w=200",
    lastMessage: "We can complete the temple in 30 days. Please share your design specifications.",
    lastMessageTime: "Mon",
    unreadCount: 1,
  },
];

const CHAT_MESSAGES: ChatMessage[] = [
  { id: "m1", conversationId: "conv1", senderId: "s1", text: "Hello! How can I help you today?", timestamp: "10:00 AM", type: "text" },
  { id: "m2", conversationId: "conv1", senderId: "me", text: "I need 200 sq ft of Makrana white marble for my home flooring. What is your best price?", timestamp: "10:15 AM", type: "text" },
  { id: "m3", conversationId: "conv1", senderId: "s1", text: "For 200 sq ft, we can offer Grade A at ₹165 per sq ft (GST extra). Polished finish included.", timestamp: "10:20 AM", type: "text" },
  { id: "m4", conversationId: "conv1", senderId: "me", text: "Can you do ₹155 per sq ft? We are a regular buyer.", timestamp: "10:25 AM", type: "text" },
  { id: "m5", conversationId: "conv1", senderId: "s1", text: "Yes, we can provide Grade A quality with custom dimensions. When do you need the delivery?", timestamp: "10:30 AM", type: "text" },
];

interface DataContextType {
  categories: Category[];
  products: Product[];
  suppliers: Supplier[];
  rfqs: RFQ[];
  conversations: Conversation[];
  chatMessages: ChatMessage[];
  inquiries: Inquiry[];
  favorites: string[];
  toggleFavorite: (productId: string) => void;
  addInquiry: (inquiry: Omit<Inquiry, "id" | "createdAt">) => void;
  sendMessage: (conversationId: string, text: string) => void;
  addRFQ: (rfq: Omit<RFQ, "id" | "quotesCount" | "createdAt">) => void;
  getProductById: (id: string) => Product | undefined;
  getSupplierById: (id: string) => Supplier | undefined;
  searchProducts: (query: string, category?: string) => Product[];
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(CHAT_MESSAGES);
  const [rfqList, setRfqList] = useState<RFQ[]>(RFQS);

  useEffect(() => {
    loadLocalData();
  }, []);

  const loadLocalData = async () => {
    try {
      const storedInquiries = await AsyncStorage.getItem("@makrana_inquiries");
      const storedFavorites = await AsyncStorage.getItem("@makrana_favorites");
      if (storedInquiries) setInquiries(JSON.parse(storedInquiries));
      if (storedFavorites) setFavorites(JSON.parse(storedFavorites));
    } catch (e) {}
  };

  const toggleFavorite = async (productId: string) => {
    const updated = favorites.includes(productId)
      ? favorites.filter((id) => id !== productId)
      : [...favorites, productId];
    setFavorites(updated);
    await AsyncStorage.setItem("@makrana_favorites", JSON.stringify(updated));
  };

  const addInquiry = async (inquiry: Omit<Inquiry, "id" | "createdAt">) => {
    const newInquiry: Inquiry = {
      ...inquiry,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    };
    const updated = [newInquiry, ...inquiries];
    setInquiries(updated);
    await AsyncStorage.setItem("@makrana_inquiries", JSON.stringify(updated));
  };

  const sendMessage = (conversationId: string, text: string) => {
    const msg: ChatMessage = {
      id: Date.now().toString(),
      conversationId,
      senderId: "me",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      type: "text",
    };
    setChatMessages((prev) => [...prev, msg]);
  };

  const addRFQ = async (rfq: Omit<RFQ, "id" | "quotesCount" | "createdAt">) => {
    const newRFQ: RFQ = {
      ...rfq,
      id: Date.now().toString(),
      quotesCount: 0,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setRfqList((prev) => [newRFQ, ...prev]);
  };

  const getProductById = (id: string) => PRODUCTS.find((p) => p.id === id);
  const getSupplierById = (id: string) => SUPPLIERS.find((s) => s.id === id);

  const searchProducts = (query: string, category?: string) => {
    let result = PRODUCTS;
    if (category && category !== "All") {
      result = result.filter((p) => p.category === category);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.tags.some((t) => t.includes(q)) ||
          p.category.toLowerCase().includes(q)
      );
    }
    return result;
  };

  return (
    <DataContext.Provider
      value={{
        categories: CATEGORIES,
        products: PRODUCTS,
        suppliers: SUPPLIERS,
        rfqs: rfqList,
        conversations: CONVERSATIONS,
        chatMessages,
        inquiries,
        favorites,
        toggleFavorite,
        addInquiry,
        sendMessage,
        addRFQ,
        getProductById,
        getSupplierById,
        searchProducts,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within DataProvider");
  return ctx;
}
