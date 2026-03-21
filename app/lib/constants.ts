// Company Information
export const COMPANY = {
  name: "Royal Superfeed",
  tagline: "Quality Feed for Quality Life",
  established: 2005,
  description: "Royal Superfeed adalah perusahaan agribisnis terkemuka yang bergerak di bidang produksi pakan ternak dan peternakan ayam petelur. Dengan komitmen terhadap kualitas dan keberlanjutan, kami menyediakan solusi pakan terbaik untuk mendukung industri peternakan Indonesia.",
};

// Contact Information
export const CONTACT = {
  address: "Jl. Lingkar Timur No.90, RT.001/RW.011, Jepang, Kec. Mejobo, Kabupaten Kudus, Jawa Tengah 59381",
  phone: "0812-2894-4593",
  whatsapp: "+62 814-6040-5391",
  email: "info@royalsuperfeed.co.id",
  sales: "sales@royalsuperfeed.co.id",
  hours: "Senin - Jumat: 08:00 - 17:00 WIB",
};

// Social Media - Update these with actual Royal Superfeed accounts
export const SOCIAL = {
  facebook: "https://facebook.com/royalsuperfeed",
  instagram: "https://instagram.com/royalsuperfeed_id",
  tiktok: "https://tiktok.com/@royalsuperfeed",
  youtube: "https://youtube.com/@RoyalSuperfeed",
  linkedin: "https://linkedin.com/company/royal-superfeed",
};

// Vision & Mission
export const VISION_MISSION = {
  vision: "Menjadi perusahaan pakan ternak terdepan yang menghasilkan produk berkualitas tinggi dan berkelanjutan untuk mendukung ketahanan pangan nasional.",
  mission: [
    "Memproduksi pakan ternak berkualitas tinggi dengan standar nutrisi yang optimal",
    "Menerapkan praktik peternakan modern yang berkelanjutan dan ramah lingkungan",
    "Memberikan pelayanan terbaik kepada pelanggan dengan solusi pakan yang inovatif",
    "Meningkatkan kesejahteraan peternak lokal melalui kemitraan yang saling menguntungkan",
    "Menjaga komitmen terhadap keamanan pangan dan kualitas produk yang konsisten",
  ],
};

// Core Values
export const CORE_VALUES = [
  {
    title: "Kualitas",
    description: "Komitmen terhadap standar kualitas tertinggi dalam setiap produk dan layanan kami.",
    icon: "quality",
  },
  {
    title: "Integritas",
    description: "Menjalankan bisnis dengan kejujuran, transparansi, dan tanggung jawab.",
    icon: "integrity",
  },
  {
    title: "Inovasi",
    description: "Terus mengembangkan solusi inovatif untuk memenuhi kebutuhan industri yang berkembang.",
    icon: "innovation",
  },
  {
    title: "Keberlanjutan",
    description: "Menerapkan praktik bisnis yang ramah lingkungan dan bertanggung jawab sosial.",
    icon: "sustainability",
  },
];

// Products Data
export const PRODUCTS = [
  {
    id: "feed-starter",
    name: "Royal Starter Feed",
    category: "Pakan Ayam Starter",
    description: "Formulasi khusus untuk anak ayam usia 0-4 minggu dengan kandungan protein tinggi untuk pertumbuhan optimal.",
    benefits: [
      "Protein 21-23% untuk pertumbuhan maksimal",
      "Kaya vitamin dan mineral",
      "Meningkatkan daya tahan tubuh",
      "Tekstur crumble mudah dikonsumsi",
    ],
    image: "/images/products/starter-feed.jpg",
    target: "Anak ayam usia 0-4 minggu",
  },
  {
    id: "feed-grower",
    name: "Royal Grower Feed",
    category: "Pakan Ayam Grower",
    description: "Pakan seimbang untuk masa pertumbuhan ayam usia 5-16 minggu dengan rasio nutrisi optimal.",
    benefits: [
      "Protein 17-19% untuk pertumbuhan sehat",
      "Kalsium dan fosfor seimbang",
      "Mendukung perkembangan tulang",
      "Efisiensi konversi pakan tinggi",
    ],
    image: "/images/products/grower-feed.jpg",
    target: "Ayam remaja usia 5-16 minggu",
  },
  {
    id: "feed-layer",
    name: "Royal Layer Feed",
    category: "Pakan Ayam Petelur",
    description: "Formula premium untuk ayam petelur usia 17 minggu ke atas, meningkatkan produksi dan kualitas telur.",
    benefits: [
      "Protein 16-18% untuk produksi optimal",
      "Kalsium tinggi untuk cangkang kuat",
      "Meningkatkan produksi telur",
      "Kaya asam amino esensial",
    ],
    image: "/images/products/layer-feed.jpg",
    target: "Ayam petelur usia 17+ minggu",
  },
  {
    id: "feed-concentrate",
    name: "Royal Concentrate",
    category: "Pakan Konsentrat",
    description: "Konsentrat bernutrisi tinggi sebagai pelengkap pakan untuk meningkatkan nilai gizi ransum.",
    benefits: [
      "Protein 40%+ super tinggi",
      "Konsentrat vitamin dan mineral",
      "Meningkatkan nilai gizi pakan",
      "Ekonomis dan efisien",
    ],
    image: "/images/products/concentrate.jpg",
    target: "Semua jenis ternak",
  },
  {
    id: "feed-premix",
    name: "Royal Premix",
    category: "Premix & Aditif",
    description: "Konsentrat vitamin, mineral, dan asam amino untuk melengkapi kebutuhan nutrisi ternak.",
    benefits: [
      "Lengkap vitamin A, D, E, K kompleks",
      "Mineral organik dan anorganik",
      "Asam amino esensial",
      "Meningkatkan imunitas",
    ],
    image: "/images/products/premix.jpg",
    target: "Suplemen tambahan",
  },
];

// Business Units
export const BUSINESS_UNITS = [
  {
    title: "Produksi Pakan Ternak",
    description: "Pabrik modern dengan kapasitas produksi 50 ton/hari, menghasilkan berbagai jenis pakan berkualitas tinggi untuk unggas dan ternak lainnya.",
    image: "/images/feed-mill.jpg",
    features: [
      "Teknologi produksi modern",
      "Quality control ketat",
      "Kapasitas 50 ton/hari",
      "Sertifikasi ISO 22000",
    ],
  },
  {
    title: "Peternakan Ayam Petelur",
    description: "Fasilitas peternakan seluas 5 hektar dengan populasi 100.000 ekor ayam petelur, menghasilkan telur segar berkualitas premium.",
    image: "/images/layer-farm.jpg",
    features: [
      "Populasi 100.000 ekor",
      "Sistem kandang battery cage",
      "Produksi 90.000 telur/hari",
      "Biosecurity ketat",
    ],
  },
];

// Sustainability & Quality
export const QUALITY_INFO = {
  certifications: [
    { name: "ISO 22000:2018", description: "Sistem Manajemen Keamanan Pangan" },
    { name: "GMP (Good Manufacturing Practice)", description: "Cara Produksi yang Baik" },
    { name: "HACCP", description: "Analisis Bahaya dan Pengendalian Titik Kritis" },
  ],
  practices: [
    {
      title: "Quality Assurance",
      description: "Setiap batch produk melalui pengujian laboratorium untuk memastikan kesesuaian dengan standar nutrisi dan keamanan.",
      icon: "qa",
    },
    {
      title: "Nutritional Standards",
      description: "Formulasi pakan dirancang oleh ahli nutrisi dengan standar NRC (National Research Council) internasional.",
      icon: "nutrition",
    },
    {
      title: "Biosecurity",
      description: "Protokol biosecurity ketat untuk mencegah kontaminasi dan penyakit di fasilitas produksi dan peternakan.",
      icon: "biosecurity",
    },
    {
      title: "Sustainability",
      description: "Penggunaan bahan baku berkelanjutan, pengelolaan limbah bertanggung jawab, dan efisiensi energi.",
      icon: "eco",
    },
  ],
};

// Farm Operations
export const FARM_OPERATIONS = {
  capacity: "100.000 ekor ayam petelur",
  dailyProduction: "90.000 butir telur per hari",
  area: "5 hektar fasilitas modern",
  stages: [
    {
      title: "Pembibitan (Brooding)",
      description: "Anak ayam dipelihara dalam lingkungan terkontrol dengan suhu dan kelembaban optimal selama 2 minggu pertama.",
      image: "/images/farm/brooding.jpg",
    },
    {
      title: "Masa Pertumbuhan (Rearing)",
      description: "Ayam remaja dipindahkan ke kandang grower dengan pakan khusus untuk perkembangan optimal hingga usia 16 minggu.",
      image: "/images/farm/rearing.jpg",
    },
    {
      title: "Masa Produksi (Laying)",
      description: "Ayam petelurproduksi dipelihara dalam kandang battery cage dengan sistem feeding dan watering otomatis.",
      image: "/images/farm/laying.jpg",
    },
    {
      title: "Pengumpulan Telur",
      description: "Telur dikumpulkan secara berkala, dibersihkan, dan disortir berdasarkan ukuran dan kualitas sebelum distribusi.",
      image: "/images/farm/egg-collection.jpg",
    },
  ],
};

// Navigation
export const NAVIGATION = [
  { name: "Beranda", href: "/" },
  { name: "Tentang Kami", href: "/about" },
  { name: "Produk", href: "/products" },
  { name: "Peternakan", href: "/farm" },
  { name: "Tur 3D", href: "/farm-tour" },
  { name: "Kualitas", href: "/quality" },
  { name: "Kontak", href: "/contact" },
];
