const categories = [
  { id: "keyboard", name: "Bàn phím cơ" },
  { id: "switch", name: "Switch" },
  { id: "keycap", name: "Keycap" },
  { id: "accessory", name: "Phụ kiện" }
];

const products = [
  {
    slug: "aurora-75-wireless",
    name: "Aurora 75 Wireless",
    category: "keyboard",
    badge: "Khuyến mãi",
    price: 1890000,
    oldPrice: 2290000,
    stock: 18,
    sold: 246,
    viewCount: 520,
    rating: 4.9,
    isNewProduct: true,
    isBestSeller: true,
    tags: ["hot-swap", "wireless", "rgb"],
    colors: ["Graphite", "Cream"],
    shortDescription: "Bàn phím cơ 75% hot-swap, gasket mount, kết nối 3 chế độ.",
    description:
      "Aurora 75 Wireless phù hợp cho góc học tập và làm việc cần một chiếc bàn phím gọn, êm và dễ tùy biến. Sản phẩm có pin 4000mAh, keycap PBT double-shot và foam tiêu âm nhiều lớp.",
    images: [
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    slug: "nova-65-aluminum",
    name: "Nova 65 Aluminum",
    category: "keyboard",
    badge: "Bán chạy",
    price: 2490000,
    oldPrice: 2790000,
    stock: 9,
    sold: 318,
    viewCount: 610,
    rating: 4.8,
    isNewProduct: false,
    isBestSeller: true,
    tags: ["aluminum", "hot-swap", "compact"],
    colors: ["Midnight", "Silver"],
    shortDescription: "Layout 65%, vỏ nhôm CNC, switch linear êm cho lập trình và gaming.",
    description:
      "Nova 65 Aluminum dùng plate FR4 và stabilizer được cân sẵn, cho cảm giác gõ chắc nhưng không quá nặng. Thiết kế nhỏ gọn giúp tiết kiệm diện tích bàn.",
    images: [
      "https://images.unsplash.com/photo-1541140532154-b024d705b90a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1613141412501-9012977f1969?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    slug: "silent-peach-switch",
    name: "Silent Peach Switch",
    category: "switch",
    badge: "Mới nhất",
    price: 135000,
    oldPrice: 0,
    stock: 120,
    sold: 87,
    viewCount: 260,
    rating: 4.7,
    isNewProduct: true,
    isBestSeller: false,
    tags: ["silent", "linear", "office"],
    colors: ["Peach"],
    shortDescription: "Bộ 10 switch linear silent, lực nhấn 45g, giảm ồn khi làm việc đêm.",
    description:
      "Silent Peach Switch được lube nhẹ tại nhà máy, hành trình mượt và âm thanh nhỏ. Phù hợp văn phòng, lớp học hoặc phòng ngủ.",
    images: [
      "https://images.unsplash.com/photo-1643818657367-49108037b8f7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1639929334632-5073f6b846e5?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    slug: "retro-pbt-keycap",
    name: "Retro PBT Keycap",
    category: "keycap",
    badge: "Combo",
    price: 690000,
    oldPrice: 820000,
    stock: 35,
    sold: 154,
    viewCount: 410,
    rating: 4.6,
    isNewProduct: false,
    isBestSeller: true,
    tags: ["pbt", "cherry-profile", "retro"],
    colors: ["Ivory", "Olive"],
    shortDescription: "Bộ keycap PBT 136 nút, profile Cherry, hỗ trợ nhiều layout phổ biến.",
    description:
      "Retro PBT Keycap có bề mặt nhám nhẹ, ký tự sắc nét và tone màu cổ điển. Bộ phím hỗ trợ 60%, 65%, 75%, TKL và full-size.",
    images: [
      "https://images.unsplash.com/photo-1625130694338-4110ba634e59?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1632076420057-49a38c115bbe?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    slug: "deskmat-cloud-grey",
    name: "Deskmat Cloud Grey",
    category: "accessory",
    badge: "Khuyến mãi",
    price: 290000,
    oldPrice: 350000,
    stock: 64,
    sold: 203,
    viewCount: 390,
    rating: 4.8,
    isNewProduct: true,
    isBestSeller: false,
    tags: ["deskmat", "waterproof", "large"],
    colors: ["Grey", "Black"],
    shortDescription: "Deskmat 900x400mm, bề mặt speed-control cân bằng, đế cao su chống trượt.",
    description:
      "Deskmat Cloud Grey phủ nano chống nước, viền may chắc và độ dày 4mm giúp bàn làm việc sạch, êm và đồng bộ hơn.",
    images: [
      "https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    slug: "artisan-coiled-cable",
    name: "Artisan Coiled Cable",
    category: "accessory",
    badge: "Limited",
    price: 420000,
    oldPrice: 0,
    stock: 7,
    sold: 61,
    viewCount: 180,
    rating: 4.5,
    isNewProduct: false,
    isBestSeller: false,
    tags: ["type-c", "aviator", "coiled"],
    colors: ["Mint", "Carbon"],
    shortDescription: "Cáp Type-C coiled có đầu aviator, hoàn thiện thủ công cho setup bàn phím.",
    description:
      "Artisan Coiled Cable dùng lõi đồng ổn định, bọc paracord và techflex. Dây phù hợp các bàn phím cơ Type-C và tạo điểm nhấn gọn gàng cho bàn làm việc.",
    images: [
      "https://images.unsplash.com/photo-1606904825846-647eb07f5be2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    slug: "luna-98-pro",
    name: "Luna 98 Pro",
    category: "keyboard",
    badge: "Hot",
    price: 2190000,
    oldPrice: 2590000,
    stock: 22,
    sold: 276,
    viewCount: 570,
    rating: 4.8,
    isNewProduct: false,
    isBestSeller: true,
    tags: ["full-layout", "wireless", "hot-swap"],
    colors: ["White", "Navy"],
    shortDescription: "Keyboard 98% compact with number pad, gasket mount and tri-mode connection.",
    description:
      "Luna 98 Pro keeps the numpad while saving desk space. It includes hot-swap sockets, dampening foam and a large battery for daily study and office use.",
    images: [
      "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    slug: "mint-linear-switch",
    name: "Mint Linear Switch",
    category: "switch",
    badge: "New",
    price: 120000,
    oldPrice: 150000,
    stock: 95,
    sold: 132,
    viewCount: 350,
    rating: 4.6,
    isNewProduct: true,
    isBestSeller: false,
    tags: ["linear", "factory-lubed", "smooth"],
    colors: ["Mint"],
    shortDescription: "Set of 10 factory-lubed linear switches with smooth travel.",
    description:
      "Mint Linear Switch is tuned for a light, clean typing feel. It works well for gaming, coding and long writing sessions.",
    images: [
      "https://images.unsplash.com/photo-1639929334632-5073f6b846e5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1643818657367-49108037b8f7?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    slug: "ocean-pbt-keycap",
    name: "Ocean PBT Keycap",
    category: "keycap",
    badge: "Best price",
    price: 760000,
    oldPrice: 890000,
    stock: 28,
    sold: 168,
    viewCount: 455,
    rating: 4.7,
    isNewProduct: true,
    isBestSeller: true,
    tags: ["pbt", "cherry-profile", "blue"],
    colors: ["Ocean", "White"],
    shortDescription: "PBT keycap kit with clean ocean colorway and wide layout support.",
    description:
      "Ocean PBT Keycap has durable legends, textured surface and enough keys for common keyboard layouts from 60% to full-size.",
    images: [
      "https://images.unsplash.com/photo-1632076420057-49a38c115bbe?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1625130694338-4110ba634e59?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    slug: "carbon-wrist-rest",
    name: "Carbon Wrist Rest",
    category: "accessory",
    badge: "Comfort",
    price: 250000,
    oldPrice: 0,
    stock: 41,
    sold: 92,
    viewCount: 300,
    rating: 4.5,
    isNewProduct: false,
    isBestSeller: false,
    tags: ["wrist-rest", "ergonomic", "carbon"],
    colors: ["Carbon"],
    shortDescription: "Soft wrist rest for TKL and 75% keyboards with anti-slip rubber base.",
    description:
      "Carbon Wrist Rest reduces wrist pressure during long typing sessions and matches dark desk setups.",
    images: [
      "https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    slug: "jade-tactile-switch",
    name: "Jade Tactile Switch",
    category: "switch",
    badge: "Tactile",
    price: 145000,
    oldPrice: 0,
    stock: 88,
    sold: 121,
    viewCount: 380,
    rating: 4.7,
    isNewProduct: false,
    isBestSeller: false,
    tags: ["tactile", "factory-lubed", "office"],
    colors: ["Jade"],
    shortDescription: "Set of 10 tactile switches with clear bump and balanced spring weight.",
    description:
      "Jade Tactile Switch gives visible feedback without being too loud, suitable for office typing and productivity setups.",
    images: [
      "https://images.unsplash.com/photo-1643818657367-49108037b8f7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1639929334632-5073f6b846e5?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    slug: "mono-pbt-keycap",
    name: "Mono PBT Keycap",
    category: "keycap",
    badge: "Minimal",
    price: 620000,
    oldPrice: 720000,
    stock: 32,
    sold: 143,
    viewCount: 330,
    rating: 4.6,
    isNewProduct: false,
    isBestSeller: false,
    tags: ["pbt", "minimal", "black-white"],
    colors: ["Black", "White"],
    shortDescription: "Minimal black and white PBT keycap set for clean desk setups.",
    description:
      "Mono PBT Keycap uses a simple high-contrast palette, durable PBT material and compatibility with many keyboard layouts.",
    images: [
      "https://images.unsplash.com/photo-1625130694338-4110ba634e59?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1632076420057-49a38c115bbe?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    slug: "studio-tool-kit",
    name: "Studio Tool Kit",
    category: "accessory",
    badge: "Toolkit",
    price: 190000,
    oldPrice: 240000,
    stock: 55,
    sold: 188,
    viewCount: 275,
    rating: 4.6,
    isNewProduct: true,
    isBestSeller: false,
    tags: ["toolkit", "switch-puller", "keycap-puller"],
    colors: ["Black"],
    shortDescription: "Keyboard maintenance toolkit with pullers, brush and switch opener.",
    description:
      "Studio Tool Kit includes the basic tools needed to clean, swap and maintain mechanical keyboards at home.",
    images: [
      "https://images.unsplash.com/photo-1606904825846-647eb07f5be2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    slug: "ember-60-kit",
    name: "Ember 60 Kit",
    category: "keyboard",
    badge: "Compact",
    price: 1590000,
    oldPrice: 0,
    stock: 16,
    sold: 101,
    viewCount: 290,
    rating: 4.5,
    isNewProduct: true,
    isBestSeller: false,
    tags: ["compact", "60-percent", "rgb"],
    colors: ["Red", "Black"],
    shortDescription: "Compact 60% keyboard kit for small desks and portable setups.",
    description:
      "Ember 60 Kit is built for users who want maximum desk space, RGB lighting and a direct, responsive typing feel.",
    images: [
      "https://images.unsplash.com/photo-1541140532154-b024d705b90a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1613141412501-9012977f1969?auto=format&fit=crop&w=1200&q=80"
    ]
  }
];

module.exports = {
  categories,
  products
};
