import { Product, RecommendedProduct, HeadToHeadComparison, CommercialEditorialBadge } from "./types"

export const products: Product[] = [
  {
    id: 1,
    name: "iPhone 15 Pro Max",
    category: "Smartphone",
    price: 1199,
    image: "/iphone-15-pro-max-premium-smartphone.jpg",
    rating: 4.8,
    reviewCount: 4280,
    specs: '6.7" Super Retina XDR, A17 Pro chip, 48MP Pro camera system, Titanium design',
    detailedSpecs: {
      display: '6.7" Super Retina XDR OLED (120Hz ProMotion, 2000 nits)',
      processor: "Apple A17 Pro (3nm)",
      gpu: "Apple 6-core GPU with Hardware Ray Tracing",
      ram: "8GB",
      storage: "256GB / 512GB / 1TB NVMe",
      battery: "4,422 mAh (up to 29h video playback)",
      camera: "48MP Main + 12MP Ultra-Wide + 12MP 5x Telephoto",
      weight: "221g",
      os: "iOS 18",
      connectivity: "5G, Wi-Fi 6E, Bluetooth 5.3, USB-C 3.0",
      features: ["Action Button", "Dynamic Island", "Titanium Frame", "Face ID"],
    },
    description:
      "Apple's flagship powerhouse featuring lightweight grade-5 titanium, cutting-edge A17 Pro performance for console-quality gaming, and an advanced 5x optical zoom camera.",
    highlights: [
      "Aerospace-grade titanium enclosure feels remarkably light",
      "Industry-leading 5x optical zoom camera for stunning portrait and travel shots",
      "Console-grade graphics and smooth 120Hz ProMotion display",
    ],
    considerations: [
      "Premium price point near the top of the smartphone market",
      "20W wired charging speed is modest compared to competitors",
    ],
    bestFor: "Best overall flagship for iOS users & mobile creators",
    tags: ["smartphone", "apple", "iphone", "camera", "premium", "flagship", "ios", "pro"],
    merchantName: "Apple Store Direct",
    productUrl: "https://www.apple.com/iphone-15-pro/",
    availability: "In Stock",
    priceSnapshotNote: "Verified official retail snapshot",
  },
  {
    id: 2,
    name: "Samsung Galaxy S24 Ultra",
    category: "Smartphone",
    price: 1299,
    image: "/samsung-galaxy-s24-ultra-flagship-phone.jpg",
    rating: 4.7,
    reviewCount: 3890,
    specs: '6.8" QHD+ Dynamic AMOLED 2X, Snapdragon 8 Gen 3, 200MP Quad Camera, S Pen included',
    detailedSpecs: {
      display: '6.8" Dynamic AMOLED 2X (1-120Hz, 2600 nits peak, Anti-reflective)',
      processor: "Qualcomm Snapdragon 8 Gen 3 for Galaxy",
      gpu: "Adreno 750",
      ram: "12GB",
      storage: "256GB / 512GB / 1TB UFS 4.0",
      battery: "5,000 mAh (45W fast charging)",
      camera: "200MP Main + 50MP 5x Periscope + 10MP 3x Telephoto + 12MP Ultra-Wide",
      weight: "232g",
      os: "Android 14 with One UI 6.1 (7 years OS updates)",
      connectivity: "5G, Wi-Fi 7, Bluetooth 5.3, USB-C 3.2",
      features: ["Integrated S Pen Stylus", "Galaxy AI Suite", "Gorilla Armor Anti-Glare", "Titanium Frame"],
    },
    description:
      "The pinnacle of Android productivity and zoom photography, featuring built-in S Pen stylus, revolutionary anti-reflective display, and comprehensive Galaxy AI tools.",
    highlights: [
      "Exceptional 200MP camera system with incredible 100x Space Zoom capability",
      "Built-in S Pen provides unmatched handwriting, sketching, and remote control",
      "Stunning anti-reflective Gorilla Armor glass cuts glare in bright sunlight",
    ],
    considerations: [
      "Large and boxy footprint may feel bulky in smaller hands",
      "High flagship price tag",
    ],
    bestFor: "Ultimate productivity & versatile zoom photography",
    tags: ["smartphone", "samsung", "android", "camera", "stylus", "s-pen", "ai", "flagship", "large-screen"],
    merchantName: "Samsung Direct",
    productUrl: "https://www.samsung.com/galaxy-s24-ultra/",
    availability: "In Stock",
    priceSnapshotNote: "Verified official retail snapshot",
  },
  {
    id: 3,
    name: "Google Pixel 8 Pro",
    category: "Smartphone",
    price: 999,
    image: "/google-pixel-8-pro-ai-phone.jpg",
    rating: 4.6,
    reviewCount: 2750,
    specs: '6.7" Super Actua OLED, Google Tensor G3, Pro 50MP triple camera, Best Take AI',
    detailedSpecs: {
      display: '6.7" Super Actua LTPO OLED (1-120Hz, 2400 nits peak)',
      processor: "Google Tensor G3 (Titan M2 security)",
      gpu: "Immortalis-G715s MC10",
      ram: "12GB LPDDR5X",
      storage: "128GB / 256GB / 512GB / 1TB UFS 3.1",
      battery: "5,050 mAh (30W fast charging)",
      camera: "50MP Main + 48MP Ultra-Wide with Macro Focus + 48MP 5x Telephoto",
      weight: "213g",
      os: "Clean Android with 7 years of OS & Feature Drops",
      connectivity: "5G, Wi-Fi 7, Bluetooth 5.3, UWB, USB-C 3.2",
      features: ["Magic Audio Eraser", "Best Take AI", "Built-in Temperature Sensor", "Call Screen"],
    },
    description:
      "Google's AI-first flagship phone offering the cleanest Android experience, industry-benchmark computational photography, and continuous feature drops for 7 years.",
    highlights: [
      "Gold-standard point-and-shoot camera with phenomenal low-light and skin tones",
      "Pioneering AI features: Magic Editor, Audio Magic Eraser, and Live Translate",
      "Guaranteed 7 full years of Android OS upgrades and security patches",
    ],
    considerations: [
      "Tensor G3 raw gaming benchmark performance trails Snapdragon 8 Gen 3",
      "Wired charging capped at 30W",
    ],
    bestFor: "Best AI photography & pure Android experience under $1000",
    tags: ["smartphone", "google", "pixel", "camera", "ai", "android", "clean", "photo", "value-flagship"],
    merchantName: "Google Store",
    productUrl: "https://store.google.com/product/pixel_8_pro",
    availability: "In Stock",
    priceSnapshotNote: "Verified official retail snapshot",
  },
  {
    id: 4,
    name: "OnePlus 12",
    category: "Smartphone",
    price: 799,
    image: "/oneplus-12-fast-charging-phone.jpg",
    rating: 4.5,
    reviewCount: 1980,
    specs: '6.82" 2K 120Hz ProXDR, Snapdragon 8 Gen 3, Hasselblad Camera, 100W SuperVOOC',
    detailedSpecs: {
      display: '6.82" 2K 120Hz ProXDR AMOLED (4500 nits peak, Aqua Touch)',
      processor: "Qualcomm Snapdragon 8 Gen 3",
      gpu: "Adreno 750",
      ram: "12GB / 16GB LPDDR5X",
      storage: "256GB / 512GB UFS 4.0",
      battery: "5,400 mAh (80W/100W wired + 50W wireless AirVOOC)",
      camera: "50MP Sony LYT-808 + 64MP 3x Periscope + 48MP Ultra-Wide (Hasselblad)",
      weight: "220g",
      os: "OxygenOS 14 (Android 14)",
      connectivity: "5G, Wi-Fi 7, Bluetooth 5.4, IR Blaster, USB-C 3.2",
      features: ["Alert Slider", "Aqua Touch (works with wet fingers)", "Dual Cryo-velocity VC cooling"],
    },
    description:
      "A flagship-killer powerhouse delivering elite Snapdragon 8 Gen 3 speed, a class-leading 5400mAh battery that charges from 0 to 100% in under 30 minutes, and 4th Gen Hasselblad optics.",
    highlights: [
      "Incredible value: flagship Snapdragon 8 Gen 3 and 16GB RAM under $800",
      "Blazing 80W/100W fast charging fills the massive 5400mAh battery in ~26 minutes",
      "Ultra-bright 4500 nit 2K display with Aqua Touch technology",
    ],
    considerations: [
      "IP65 water resistance rating rather than full IP68 submersion",
      "No official desktop mode",
    ],
    bestFor: "Best flagship performance & ultra-fast charging on a budget",
    tags: ["smartphone", "oneplus", "android", "budget", "fast-charging", "battery", "gaming", "value"],
    merchantName: "OnePlus Direct",
    productUrl: "https://www.oneplus.com/oneplus-12",
    availability: "In Stock",
    priceSnapshotNote: "Verified official retail snapshot",
  },
  {
    id: 5,
    name: 'MacBook Pro 16" M3 Max',
    category: "Laptop",
    price: 3499,
    image: "/macbook-pro-16-inch-m3-max-laptop.jpg",
    rating: 4.9,
    reviewCount: 2150,
    specs: '16.2" Liquid Retina XDR (120Hz), Apple M3 Max (16-core CPU / 40-core GPU), 36GB RAM, 1TB SSD',
    detailedSpecs: {
      display: '16.2" Liquid Retina XDR (3456x2234, 120Hz ProMotion, 1600 nits peak)',
      processor: "Apple M3 Max (16-core CPU: 12 performance, 4 efficiency)",
      gpu: "Apple 40-core GPU with Dynamic Caching & Hardware Ray Tracing",
      ram: "36GB / 48GB / 128GB Unified Memory",
      storage: "1TB / 2TB / 4TB / 8TB PCIe SSD (up to 7.4GB/s)",
      battery: "100Wh (up to 22 hours battery life, 140W MagSafe 3)",
      weight: "2.16 kg (4.8 lbs)",
      os: "macOS Sonoma / Sequoia",
      connectivity: "3x Thunderbolt 4 / USB-C, HDMI 2.1, SDXC slot, MagSafe 3, Wi-Fi 6E",
      features: ["Six-speaker sound system with Spatial Audio", "Studio-quality 3-mic array", "1080p FaceTime HD camera"],
    },
    description:
      "The definitive workstation laptop for software engineers, 3D artists, machine learning practitioners, and video editors demanding extreme power with unprecedented battery life.",
    highlights: [
      "Monstrous M3 Max compute performance runs heavy LLMs and 8K video timelines unplugged",
      "Unrivaled 22-hour battery life and near-silent operation under typical dev loads",
      "Reference-grade Liquid Retina XDR mini-LED display with 1600 nits peak HDR brightness",
    ],
    considerations: [
      "Substantial financial investment",
      "Heavier footprint (2.16 kg) not meant for ultralight travel",
    ],
    bestFor: "Ultimate laptop for software engineering, ML local models & video production",
    tags: ["laptop", "apple", "macbook", "coding", "programming", "machine-learning", "video-editing", "creator", "premium", "m3-max"],
    merchantName: "Apple Store Direct",
    productUrl: "https://www.apple.com/macbook-pro/",
    availability: "In Stock",
    priceSnapshotNote: "Verified official retail snapshot",
  },
  {
    id: 6,
    name: "Dell XPS 15",
    category: "Laptop",
    price: 1999,
    image: "/dell-xps-15-premium-laptop.jpg",
    rating: 4.7,
    reviewCount: 3120,
    specs: '15.6" 3.5K OLED Touch, Intel Core i9-13900H, NVIDIA RTX 4070, 32GB RAM, 1TB SSD',
    detailedSpecs: {
      display: '15.6" 3.5K (3456x2160) OLED InfinityEdge Touch (400 nits, 100% DCI-P3)',
      processor: "Intel Core i9-13900H (14 cores, up to 5.4 GHz)",
      gpu: "NVIDIA GeForce RTX 4070 (8GB GDDR6)",
      ram: "32GB DDR5 4800MHz (upgradeable)",
      storage: "1TB M.2 PCIe NVMe SSD (dual M.2 slots)",
      battery: "86Wh (up to 8-10 hours light use)",
      weight: "1.92 kg (4.23 lbs)",
      os: "Windows 11 Pro",
      connectivity: "2x Thunderbolt 4, 1x USB-C 3.2 Gen 2, Full-size SD card reader, 3.5mm audio",
      features: ["CNC Machined Aluminum chassis", "Carbon fiber palm rest", "Quad speaker sound"],
    },
    description:
      "A masterclass in Windows craftsmanship, blending a breathtaking 3.5K OLED InfinityEdge display with Intel Core i9 and RTX 4070 graphics in a sleek aluminum chassis.",
    highlights: [
      "Mesmerizing 3.5K OLED touch panel with infinite contrast and vivid color fidelity",
      "Versatile balance of high productivity, creative editing power, and discrete RTX GPU",
      "Both RAM and SSD storage are user-upgradeable",
    ],
    considerations: [
      "Fans spin up audibly under sustained rendering or intense gaming loads",
      "Lacks native full-size USB-A and HDMI ports (requires USB-C adapter)",
    ],
    bestFor: "Best Windows laptop for content creators & power executives",
    tags: ["laptop", "dell", "windows", "oled", "creative", "coding", "productivity", "rtx", "premium"],
    merchantName: "Dell Official",
    productUrl: "https://www.dell.com/en-us/shop/dell-laptops/xps-15-laptop",
    availability: "In Stock",
    priceSnapshotNote: "Verified official retail snapshot",
  },
  {
    id: 7,
    name: "Lenovo ThinkPad X1 Carbon",
    category: "Laptop",
    price: 1599,
    image: "/lenovo-thinkpad-x1-carbon-business-laptop.jpg",
    rating: 4.6,
    reviewCount: 2640,
    specs: '14" 2.8K OLED (120Hz), Intel Core Ultra 7 155H, 32GB RAM, 1TB SSD, 1.12kg Ultra-light',
    detailedSpecs: {
      display: '14" 2.8K (2880x1800) OLED (120Hz, 400 nits, HDR 500)',
      processor: "Intel Core Ultra 7 155H (16 cores with dedicated NPU for AI)",
      gpu: "Intel Arc Graphics",
      ram: "32GB LPDDR5X 7500MHz",
      storage: "1TB PCIe Gen 4 Performance SSD",
      battery: "57Wh (up to 14 hours battery life, Rapid Charge)",
      weight: "1.12 kg (2.47 lbs)",
      os: "Windows 11 Pro / Linux certified",
      connectivity: "2x Thunderbolt 4, 2x USB-A 3.2, 1x HDMI 2.1, 3.5mm audio, optional 5G",
      features: ["Legendary spill-resistant keyboard with TrackPoint", "MIL-STD 810H durability", "Physical webcam privacy shutter"],
    },
    description:
      "The undisputed gold standard for business portability and typing comfort, weighing only 1.12kg with aerospace carbon fiber and an incredible keyboard.",
    highlights: [
      "Ultra-lightweight 1.12kg design with military-grade MIL-STD 810H ruggedness",
      "Class-leading ergonomic keyboard that programmers and writers adore",
      "Generous port selection including full-size USB-A and HDMI without needing dongles",
    ],
    considerations: [
      "Integrated Intel Arc GPU is not intended for heavy 3D AAA gaming",
      "RAM is soldered onto motherboard (non-upgradeable post-purchase)",
    ],
    bestFor: "Best ultra-portable business & coding laptop for frequent travelers",
    tags: ["laptop", "lenovo", "thinkpad", "lightweight", "travel", "business", "coding", "keyboard", "portable"],
    merchantName: "Lenovo Direct",
    productUrl: "https://www.lenovo.com/thinkpad-x1-carbon",
    availability: "In Stock",
    priceSnapshotNote: "Verified official retail snapshot",
  },
  {
    id: 8,
    name: "ASUS ROG Zephyrus G16",
    category: "Laptop",
    price: 2499,
    image: "/asus-rog-zephyrus-g16.png",
    rating: 4.8,
    reviewCount: 1890,
    specs: '16" 2.5K 240Hz OLED ROG Nebula Display, Intel Core Ultra 9 185H, NVIDIA RTX 4090, 32GB RAM',
    detailedSpecs: {
      display: '16" 2.5K (2560x1600) ROG Nebula OLED (240Hz, 0.2ms, G-Sync, 500 nits)',
      processor: "Intel Core Ultra 9 185H (16 cores with AI NPU)",
      gpu: "NVIDIA GeForce RTX 4090 (16GB GDDR6, 115W TGP)",
      ram: "32GB LPDDR5X 7467MHz",
      storage: "2TB PCIe 4.0 NVMe M.2 SSD",
      battery: "90Wh (up to 7-9 hours productivity)",
      weight: "1.85 kg (4.08 lbs)",
      os: "Windows 11 Home",
      connectivity: "1x Thunderbolt 4, 1x USB-C 3.2 Gen 2, 2x USB-A 3.2 Gen 2, HDMI 2.1, SD card reader",
      features: ["Slash Lighting customizable lid", "Tri-fan liquid metal cooling", "6-speaker Dolby Atmos system"],
    },
    description:
      "A breathtaking thin-and-light gaming monster that packs an RTX 4090 GPU and a blazing 240Hz OLED display into a CNC aluminum chassis under 1.9kg.",
    highlights: [
      "Uncompromising competitive gaming framerates powered by RTX 4090 and 240Hz 0.2ms OLED",
      "Exceptionally slim 1.49cm aluminum profile weighing under 1.85kg",
      "Vibrant ROG Nebula OLED with deep blacks and 100% DCI-P3 color accuracy",
    ],
    considerations: [
      "Premium gaming investment",
      "Power brick adds extra travel weight when carrying on long trips",
    ],
    bestFor: "Best ultra-thin gaming laptop for competitive esports & creative pros",
    tags: ["laptop", "gaming", "asus", "rog", "rtx4090", "competitive", "high-performance", "240hz", "oled"],
    merchantName: "ASUS Store",
    productUrl: "https://rog.asus.com/laptops/rog-zephyrus-g16",
    availability: "In Stock",
    priceSnapshotNote: "Verified official retail snapshot",
  },
  {
    id: 9,
    name: "Sony WH-1000XM5",
    category: "Headphones",
    price: 399,
    image: "/sony-wh-1000xm5-noise-cancelling-headphones.jpg",
    rating: 4.8,
    reviewCount: 6420,
    specs: "Industry-leading Dual-Processor ANC, 30-hour battery, LDAC Hi-Res Audio, 8-mic array",
    detailedSpecs: {
      anc: "Integrated V1 + QN1 dual processor auto NC optimizer",
      battery: "30 hours (ANC On) / 40 hours (ANC Off)",
      codecs: "LDAC, AAC, SBC (Hi-Res Audio Wireless)",
      comfort: "Soft fit leatherette with stepless slider",
      weight: "250g (8.8 oz)",
      connectivity: "Bluetooth 5.2, Multipoint 2-device pairing, 3.5mm wired jack",
      features: ["Auto NC Optimizer", "Speak-to-Chat", "8 beamforming microphones", "Touch sensor controls"],
    },
    description:
      "The undisputed king of active noise cancellation, engineered with dual processors and 8 microphones to silence airplane engine drone, busy cafes, and office chatter.",
    highlights: [
      "Benchmark noise cancellation dramatically dampens ambient background sounds and commutes",
      "Plush, lightweight 250g soft-fit leather headband ensures all-day flight comfort",
      "LDAC codec support delivers audiophile-grade wireless sound resolution",
    ],
    considerations: [
      "Earcups rotate flat but the headband does not fold inward into a ball",
      "Touch gesture controls require a short learning curve",
    ],
    bestFor: "Best overall noise-cancelling headphones for air travel & commuting",
    tags: ["headphones", "sony", "anc", "noise-cancelling", "travel", "wireless", "bluetooth", "audio", "long-battery"],
    merchantName: "Sony Direct / Best Buy",
    productUrl: "https://electronics.sony.com/audio/headphones/headband/p/wh1000xm5-b",
    availability: "In Stock",
    priceSnapshotNote: "Verified official retail snapshot",
  },
  {
    id: 10,
    name: "Apple AirPods Pro Max",
    category: "Headphones",
    price: 549,
    image: "/apple-airpods-pro-max-premium-headphones.jpg",
    rating: 4.7,
    reviewCount: 4180,
    specs: "Custom Apple H1 chips, Computational Audio, Spatial Audio with Head Tracking, Anodized Aluminum",
    detailedSpecs: {
      anc: "Pro-level Active Noise Cancellation & Transparency Mode",
      battery: "20 hours with ANC and Spatial Audio",
      codecs: "AAC, SBC, Apple Computational Audio",
      comfort: "Knit mesh canopy with memory foam ear cushions",
      weight: "384.8g (13.6 oz)",
      connectivity: "Bluetooth 5.0, Lightning / USB-C port, Seamless Apple Ecosystem switching",
      features: ["Dynamic head-tracking Spatial Audio", "Digital Crown control", "Breathable knit mesh canopy"],
    },
    description:
      "Luxury over-ear headphones boasting precision acoustical engineering, peerless Transparency mode, and cinema-like Personalized Spatial Audio for the Apple ecosystem.",
    highlights: [
      "The most natural, uncanny Transparency mode on any consumer headphones",
      "Sublime build quality with stainless steel frame and acoustically engineered knit mesh canopy",
      "Cinema-grade Spatial Audio with dynamic head tracking for movies and Dolby Atmos music",
    ],
    considerations: [
      "Heavier at 384g due to premium aluminum and stainless steel construction",
      "Included Smart Case provides minimal travel protection",
    ],
    bestFor: "Best luxury sound & seamless Apple ecosystem integration",
    tags: ["headphones", "apple", "airpods", "spatial-audio", "anc", "luxury", "ios", "premium-audio"],
    merchantName: "Apple Store Direct",
    productUrl: "https://www.apple.com/airpods-max/",
    availability: "In Stock",
    priceSnapshotNote: "Verified official retail snapshot",
  },
  {
    id: 11,
    name: "Bose QuietComfort Ultra",
    category: "Headphones",
    price: 429,
    image: "/bose-quietcomfort-ultra-headphones.jpg",
    rating: 4.6,
    reviewCount: 3210,
    specs: "Bose Immersive Audio, CustomTune personalized ANC, Ultra-plush comfort, 24-hour battery",
    detailedSpecs: {
      anc: "CustomTune personalized acoustic calibration",
      battery: "24 hours (18 hours with Immersive Audio)",
      codecs: "aptX Adaptive, AAC, SBC",
      comfort: "Ultra-plush protein leather with folding hinges",
      weight: "253g (8.9 oz)",
      connectivity: "Bluetooth 5.3, Multipoint, aptX Adaptive, 3.5mm audio jack",
      features: ["CustomTune sound calibration", "Bose Immersive Audio (spatial)", "Folding hinges with compact travel case"],
    },
    description:
      "Legendary Bose comfort paired with spatialized Immersive Audio and CustomTune technology that customizes noise cancellation specifically to your ear canal shape.",
    highlights: [
      "Unmatched ergonomic comfort with plush protein-leather earcups for 10+ hour wear",
      "Folds down into a truly compact hard-shell travel case for effortless packing",
      "CustomTune technology calibrates noise cancelling to your individual ear acoustics",
    ],
    considerations: [
      "Battery life drops to 18 hours when Immersive Audio mode is continuously enabled",
      "Microphone call quality in windy outdoor conditions is average",
    ],
    bestFor: "Best ergonomic comfort & folding design for long-haul flights",
    tags: ["headphones", "bose", "anc", "comfortable", "travel", "folding", "wireless", "spatial-audio"],
    merchantName: "Bose Official",
    productUrl: "https://www.bose.com/p/headphones/bose-quietcomfort-ultra-headphones",
    availability: "In Stock",
    priceSnapshotNote: "Verified official retail snapshot",
  },
  {
    id: 12,
    name: 'iPad Pro 12.9" M2',
    category: "Tablet",
    price: 1099,
    image: "/ipad-pro-12-9-inch-m2-tablet.jpg",
    rating: 4.8,
    reviewCount: 3950,
    specs: '12.9" Liquid Retina XDR Mini-LED (120Hz ProMotion), Apple M2 chip, Apple Pencil hover, Face ID',
    detailedSpecs: {
      display: '12.9" Liquid Retina XDR (2732x2048 mini-LED, 1600 nits peak HDR, 120Hz)',
      processor: "Apple M2 (8-core CPU, 10-core GPU, 16-core Neural Engine)",
      ram: "8GB / 16GB Unified Memory",
      storage: "128GB / 256GB / 512GB / 1TB / 2TB",
      battery: "40.88 Wh (up to 10 hours web/video)",
      camera: "12MP Wide + 10MP Ultra-Wide + LiDAR Scanner + 12MP front",
      weight: "682g (1.5 lbs)",
      os: "iPadOS 18 (Stage Manager, Apple Pencil Hover)",
      connectivity: "Thunderbolt / USB 4, Wi-Fi 6E, Bluetooth 5.3, optional 5G",
      features: ["Apple Pencil 2 & Hover support", "Magic Keyboard compatibility", "Four speaker audio"],
    },
    description:
      "The ultimate tablet for digital artists, students taking rich multimedia notes, and mobile creators who need workstation-tier M2 graphics on a brilliant mini-LED display.",
    highlights: [
      "Breathtaking 12.9-inch mini-LED display with true deep blacks and 1000 nits full-screen brightness",
      "M2 desktop silicon handles 4K ProRes multi-stream editing and heavy Procreate illustrations effortlessly",
      "Apple Pencil hover feature previews brush marks and color mixing before touching the glass",
    ],
    considerations: [
      "Magic Keyboard and Apple Pencil accessories sold separately",
      "iPadOS multitasking is still more restricted than full macOS",
    ],
    bestFor: "Best digital art, note-taking, and mobile creative powerhouse",
    tags: ["tablet", "apple", "ipad", "drawing", "students", "notes", "m2", "stylus", "art", "screen"],
    merchantName: "Apple Store Direct",
    productUrl: "https://www.apple.com/ipad-pro/",
    availability: "In Stock",
    priceSnapshotNote: "Verified official retail snapshot",
  },
  {
    id: 13,
    name: "Samsung Galaxy Tab S9 Ultra",
    category: "Tablet",
    price: 1199,
    image: "/samsung-galaxy-tab-s9-ultra-tablet.jpg",
    rating: 4.7,
    reviewCount: 2310,
    specs: '14.6" Dynamic AMOLED 2X (120Hz), Snapdragon 8 Gen 2, S Pen included in box, IP68 water resistance',
    detailedSpecs: {
      display: '14.6" Dynamic AMOLED 2X (2960x1848, 120Hz, HDR10+, Vision Booster)',
      processor: "Qualcomm Snapdragon 8 Gen 2 for Galaxy",
      gpu: "Adreno 740",
      ram: "12GB / 16GB",
      storage: "256GB / 512GB / 1TB (expandable via MicroSD up to 1TB)",
      battery: "11,200 mAh (45W fast charging)",
      camera: "13MP + 8MP rear, Dual 12MP front (Wide + Ultra-Wide)",
      weight: "732g (1.61 lbs)",
      os: "Android 14 with Samsung DeX",
      connectivity: "Wi-Fi 6E, Bluetooth 5.3, USB-C 3.2, MicroSD card slot",
      features: ["Included IP68 S Pen with ultra-low latency", "Samsung DeX desktop workstation mode", "Quad AKG speakers"],
    },
    description:
      "A massive 14.6-inch AMOLED canvas that transforms into a full desktop environment with Samsung DeX, complete with an included pressure-sensitive S Pen and IP68 water resistance.",
    highlights: [
      "Colossal 14.6-inch vibrant AMOLED display provides immense split-screen multitasking room",
      "S Pen stylus comes free in the box with no extra purchase required",
      "Samsung DeX turns the tablet into a real windowed desktop PC experience",
    ],
    considerations: [
      "14.6-inch footprint requires a roomy backpack sleeve",
      "Android tablet app ecosystem has fewer specialized music apps than iOS",
    ],
    bestFor: "Best massive screen tablet for multitasking, movies & DeX desktop mode",
    tags: ["tablet", "samsung", "android", "large-screen", "s-pen", "multitasking", "dex", "media", "student"],
    merchantName: "Samsung Direct",
    productUrl: "https://www.samsung.com/galaxy-tab-s9-ultra",
    availability: "In Stock",
    priceSnapshotNote: "Verified official retail snapshot",
  },
  {
    id: 14,
    name: "Microsoft Surface Pro 9",
    category: "Tablet",
    price: 999,
    image: "/microsoft-surface-pro-9-2-in-1-tablet.jpg",
    rating: 4.6,
    reviewCount: 2840,
    specs: '13" PixelSense Flow (120Hz), Intel Core i7-1255U, 16GB RAM, 256GB SSD, Full Windows 11',
    detailedSpecs: {
      display: '13" PixelSense Flow (2880x1920, 3:2 aspect ratio, 120Hz dynamic)',
      processor: "12th Gen Intel Core i7-1255U (10 cores)",
      gpu: "Intel Iris Xe Graphics",
      ram: "8GB / 16GB / 32GB LPDDR5",
      storage: "128GB / 256GB / 512GB / 1TB Removable SSD",
      battery: "47.7Wh (up to 15.5 hours typical usage)",
      weight: "879g (1.94 lbs tablet only)",
      os: "Windows 11 Home / Pro",
      connectivity: "2x Thunderbolt 4 / USB-C, Surface Connect port, Wi-Fi 6E",
      features: ["Built-in 165° adjustable kickstand", "Slim Pen 2 haptic feedback", "Removable SSD"],
    },
    description:
      "The premier 2-in-1 hybrid providing the flexibility of a touch tablet with the full power of desktop Windows 11, running all legacy desktop software and developer tools.",
    highlights: [
      "Runs complete desktop Windows 11 apps, full IDEs, Office suite, and legacy .exe software",
      "Iconic built-in multi-angle kickstand works seamlessly on desks, tables, and podiums",
      "Surface Slim Pen 2 delivers tactile haptic vibrations that feel like real paper friction",
    ],
    considerations: [
      "Surface Pro Signature Keyboard and Slim Pen 2 are sold separately",
      "Lap usability is trickier than a traditional hinged clamshell laptop",
    ],
    bestFor: "Best 2-in-1 laptop-tablet hybrid for university students & Windows pros",
    tags: ["tablet", "laptop", "2-in-1", "microsoft", "surface", "windows", "students", "university", "notes", "productivity"],
    merchantName: "Microsoft Store",
    productUrl: "https://www.microsoft.com/surface/devices/surface-pro-9",
    availability: "In Stock",
    priceSnapshotNote: "Verified official retail snapshot",
  },
  {
    id: 15,
    name: "Apple Watch Series 9",
    category: "Smartwatch",
    price: 399,
    image: "/apple-watch-series-9-smartwatch.jpg",
    rating: 4.7,
    reviewCount: 5120,
    specs: "S9 SiP with 4-core Neural Engine, Double Tap gesture, 2000 nits Always-On Retina, ECG & Blood Oxygen",
    detailedSpecs: {
      display: "Always-On Retina LTPO OLED (up to 2000 nits, 1 nit min in dark)",
      processor: "Apple S9 SiP with second-generation UWB chip",
      battery: "18 hours all-day (36 hours in Low Power Mode)",
      weight: "31.9g (41mm) / 38.7g (45mm)",
      waterproof: "50m water resistant (swimproof ISO 22810:2010)",
      os: "watchOS 11",
      connectivity: "Wi-Fi 4, Bluetooth 5.3, UWB Gen 2, optional LTE Cellular",
      features: ["Double Tap gesture", "ECG sensor", "Blood Oxygen sensor", "Crash Detection", "Fall Detection"],
    },
    description:
      "The world's most popular smartwatch, supercharged with the fast S9 chip, magical one-handed Double Tap gesture, on-device Siri, and comprehensive cardio health metrics.",
    highlights: [
      "Magical Double Tap gesture controls timers, calls, and music using just two fingers",
      "Industry-trusted medical-grade heart rate monitoring, ECG app, and sleep stage tracking",
      "Ultra-bright 2000 nit display ensures effortless glanceability in direct sunlight",
    ],
    considerations: [
      "Daily charging required (18-36 hour battery life)",
      "Requires an Apple iPhone to set up and sync",
    ],
    bestFor: "Best everyday health, fitness & lifestyle companion for iPhone users",
    tags: ["smartwatch", "apple", "fitness", "health", "heart-rate", "running", "iphone", "lifestyle"],
    merchantName: "Apple Store Direct",
    productUrl: "https://www.apple.com/apple-watch-series-9/",
    availability: "In Stock",
    priceSnapshotNote: "Verified official retail snapshot",
  },
  {
    id: 16,
    name: "Samsung Galaxy Watch 6 Classic",
    category: "Smartwatch",
    price: 299,
    image: "/samsung-galaxy-watch-6-classic-smartwatch.jpg",
    rating: 4.6,
    reviewCount: 3410,
    specs: "Tactile Physical Rotating Bezel, Sapphire Crystal Glass, BIA Body Composition sensor, Sleep Coaching",
    detailedSpecs: {
      display: '1.5" (47mm) / 1.3" (43mm) Super AMOLED (Sapphire Crystal)',
      processor: "Exynos W930 (Dual-core 1.4GHz)",
      ram: "2GB RAM + 16GB Storage",
      battery: "425 mAh (up to 40 hours typical usage, wireless fast charging)",
      weight: "59.0g (47mm stainless steel)",
      waterproof: "IP68 + 5ATM (50 meters)",
      os: "Wear OS Powered by Samsung (One UI 5 Watch)",
      connectivity: "Bluetooth 5.3, Wi-Fi, NFC, GPS, optional LTE",
      features: ["Physical Rotating Bezel", "BioActive Sensor (BIA Body Fat %)", "Blood Pressure monitor"],
    },
    description:
      "A classic timeless timepiece with stainless steel casing and an intuitive physical rotating bezel, equipped with BioActive body composition analysis and advanced sleep coaching.",
    highlights: [
      "Physical rotating bezel provides satisfying, precise tactile navigation through menus",
      "BIA Body Composition sensor measures skeletal muscle and body fat percentage on your wrist",
      "Premium stainless steel construction with scratch-resistant sapphire crystal glass",
    ],
    considerations: [
      "Blood pressure and ECG features require a paired Samsung Galaxy phone",
      "Substantial weight on the wrist compared to sport bands",
    ],
    bestFor: "Best traditional aesthetic smartwatch with rotating bezel for Android",
    tags: ["smartwatch", "samsung", "android", "fitness", "classic", "health", "bezel", "body-composition"],
    merchantName: "Samsung Direct",
    productUrl: "https://www.samsung.com/galaxy-watch6-classic",
    availability: "In Stock",
    priceSnapshotNote: "Verified official retail snapshot",
  },
  {
    id: 17,
    name: "GoPro Hero 12",
    category: "Camera",
    price: 499,
    image: "/gopro-hero-12-action-camera.jpg",
    rating: 4.8,
    reviewCount: 3100,
    specs: "5.3K60 / 4K120 HDR Video, HyperSmooth 6.0 + 360° Horizon Lock, 2x Longer Enduro Battery, 10m Waterproof",
    detailedSpecs: {
      sensor: '1/1.9" CMOS (27MP Photo resolution)',
      video: "5.3K at 60fps, 4K at 120fps, 2.7K at 240fps (8x slow-mo)",
      stabilization: "HyperSmooth 6.0 with AutoBoost + 360° Horizon Lock",
      waterproof: "Waterproof to 33ft (10m) without housing",
      battery: "1720 mAh Enduro Cold-Weather Battery (up to 70 mins continuous 5.3K60)",
      weight: "154g (5.4 oz)",
      connectivity: "Bluetooth 5.3, Wi-Fi, USB-C, 1/4-20 tripod thread",
      features: ["HyperSmooth 6.0", "360° Horizon Lock", "10-bit GP-Log color", "Wireless audio support (AirPods)"],
    },
    description:
      "The undisputed gold standard for rugged action sports, underwater adventures, and outdoor vlogging with class-leading HyperSmooth 6.0 stabilization and HDR 5.3K video.",
    highlights: [
      "Phenomenal HyperSmooth 6.0 stabilization keeps intense downhill bike and surf footage completely level",
      "Rugged waterproof body survives depths of 10m (33ft) without needing an external case",
      "Supports wireless Bluetooth audio recording directly from AirPods and lavalier mics",
    ],
    considerations: [
      "Small sensor is tailored for daylight action rather than dark indoor rooms",
      "Lacks built-in GPS logging compared to Hero 11",
    ],
    bestFor: "Best action camera for sports, surfing, skiing, travel & rugged vlogging",
    tags: ["camera", "gopro", "action-cam", "waterproof", "video", "4k", "vlog", "sports", "adventure", "travel"],
    merchantName: "GoPro Official / B&H Photo",
    productUrl: "https://gopro.com/hero12-black",
    availability: "In Stock",
    priceSnapshotNote: "Verified official retail snapshot",
  },
  {
    id: 18,
    name: "DJI Air 3S",
    category: "Drone",
    price: 999,
    image: "/dji-air-3s-drone-camera.jpg",
    rating: 4.7,
    reviewCount: 1650,
    specs: "Dual-Camera (1\" CMOS 50MP Main + 70mm Medium Telephoto), Nightscape Omnidirectional Obstacle Sensing, 45-min Flight",
    detailedSpecs: {
      camera: 'Primary: 1-inch CMOS 50MP (24mm, 4K/120fps HDR) | Telephoto: 1/1.3-inch 48MP (70mm 3x zoom)',
      flightTime: "45 minutes maximum flight time per battery pack",
      sensor: "Forward LiDAR + Omnidirectional Vision Sensors",
      video: "4K/60fps HDR, 4K/120fps Slow-mo, 10-bit D-Log M",
      weight: "724g",
      connectivity: "DJI O4 HD Video Transmission (up to 20km range)",
      features: ["Forward LiDAR Nightscape Obstacle Sensing", "Free Panorama mode", "Subject Tracking FocusTrack"],
    },
    description:
      "An advanced travel drone featuring a dual 1-inch primary and 70mm telephoto camera system, next-gen LiDAR night obstacle avoidance, and 45 minutes of cinematic flight.",
    highlights: [
      "Dual primary cameras provide cinematic 24mm wide establishing shots and compressed 70mm telephoto angles",
      "Forward-facing LiDAR enables safe automated return-to-home and obstacle sensing even at night",
      "Long 45-minute flight time and robust wind resistance for coastal flying",
    ],
    considerations: [
      "Weight is 724g, requiring FAA registration in the United States and license in some regions",
      "Higher price point than entry-level DJI Mini series",
    ],
    bestFor: "Best aerial cinematography and landscape photography for enthusiasts",
    tags: ["drone", "dji", "camera", "aerial", "photography", "video", "travel", "cinematography", "4k"],
    merchantName: "DJI Store Direct",
    productUrl: "https://www.dji.com/air-3s",
    availability: "In Stock",
    priceSnapshotNote: "Verified official retail snapshot",
  },
  {
    id: 19,
    name: "Nintendo Switch OLED",
    category: "Gaming",
    price: 349,
    image: "/nintendo-switch-oled-gaming-console.jpg",
    rating: 4.6,
    reviewCount: 8200,
    specs: '7.0" OLED Screen with vivid colors, 64GB Internal Storage, Wide Adjustable Kickstand, Enhanced Audio',
    detailedSpecs: {
      display: '7.0" OLED capacitive touch screen (720p handheld / 1080p TV mode)',
      processor: "Custom NVIDIA Tegra processor",
      storage: "64GB internal (expandable via MicroSD up to 2TB)",
      battery: "4310 mAh (approx. 4.5 to 9 hours depending on game)",
      weight: "420g (0.93 lbs with Joy-Con attached)",
      connectivity: "Wi-Fi, Bluetooth 4.1, USB-C, Wired LAN port on TV dock",
      features: ["Handheld / Tabletop / TV modes", "Detachable Joy-Con controllers", "Sturdy full-width kickstand"],
    },
    description:
      "The premier hybrid gaming console featuring a vibrant 7-inch OLED screen, allowing you to play acclaimed Nintendo exclusives anywhere from your living room TV to airplane tray tables.",
    highlights: [
      "Gorgeous 7-inch OLED display makes Zelda, Mario, and indie titles burst with rich contrast",
      "Seamlessly shifts between handheld gaming on the subway and big-screen TV multiplayer in the living room",
      "Huge library of family-friendly classics and indie masterpieces",
    ],
    considerations: [
      "Visual resolution capped at 1080p docked and 720p handheld",
      "Lower raw compute power compared to stationary home consoles like PS5",
    ],
    bestFor: "Best portable family gaming, Nintendo exclusives & handheld travel",
    tags: ["gaming", "nintendo", "switch", "console", "portable", "handheld", "family", "budget", "travel"],
    merchantName: "Nintendo Direct / Best Buy",
    productUrl: "https://www.nintendo.com/switch/oled-model/",
    availability: "In Stock",
    priceSnapshotNote: "Verified official retail snapshot",
  },
  {
    id: 20,
    name: "PlayStation 5",
    category: "Gaming",
    price: 499,
    image: "/playstation-5-gaming-console.jpg",
    rating: 4.8,
    reviewCount: 11400,
    specs: "Ultra-High Speed 825GB Custom SSD, Ray Tracing, 4K at up to 120fps, DualSense Haptic Feedback & Adaptive Triggers",
    detailedSpecs: {
      processor: "AMD Ryzen Zen 2 (8 Cores / 16 Threads up to 3.5GHz)",
      gpu: "AMD Radeon RDNA 2-based graphics engine (10.28 TFLOPs with Ray Tracing)",
      ram: "16GB GDDR6 (448GB/s bandwidth)",
      storage: "825GB Custom NVMe SSD (5.5GB/s raw read speed, M.2 expandable)",
      weight: "3.9 kg (Disc Edition) / 3.4 kg (Digital Edition)",
      connectivity: "1x HDMI 2.1 (4K 120Hz / 8K / VRR), 1x USB-C, 3x USB-A, Gigabit Ethernet",
      features: ["Tempest 3D AudioTech", "DualSense Controller with dynamic Adaptive Triggers & Haptic feedback"],
    },
    description:
      "Sony's next-generation gaming juggernaut delivering near-instant game load times with ultra-fast custom SSD, breathtaking 4K ray-traced visuals, and revolutionary DualSense haptics.",
    highlights: [
      "Ultra-fast custom SSD eliminates loading screens in massive open-world titles",
      "Revolutionary DualSense haptic triggers simulate drawing a bowstring and driving on gravel",
      "Unrivaled lineup of cinematic story games: Spider-Man 2, God of War Ragnarok, and Horizon",
    ],
    considerations: [
      "Large console dimensions require adequate TV console ventilation",
      "Base 825GB SSD fills up quickly with modern 100GB+ game installs (M.2 expansion recommended)",
    ],
    bestFor: "Best 4K home console gaming with immersive haptic feedback & blockbuster exclusives",
    tags: ["gaming", "sony", "ps5", "playstation", "console", "4k", "ray-tracing", "exclusive", "high-performance"],
    merchantName: "PlayStation Direct / Best Buy",
    productUrl: "https://direct.playstation.com/en-us/hardware/ps5",
    availability: "In Stock",
    priceSnapshotNote: "Verified official retail snapshot",
  },
]

export function getProductById(id: number): Product | undefined {
  return products.find((p) => p.id === id)
}

export function getAllCategories(): string[] {
  return Array.from(new Set(products.map((p) => p.category)))
}

export interface CategorySummary {
  name: string
  count: number
  description: string
  popularQuery: string
}

export function getCategorySummaries(): CategorySummary[] {
  return [
    {
      name: "Laptop",
      count: products.filter((p) => p.category === "Laptop").length,
      description: "Workstations, developer ultrabooks & esports rigs",
      popularQuery: "Best laptop for programming and machine learning",
    },
    {
      name: "Smartphone",
      count: products.filter((p) => p.category === "Smartphone").length,
      description: "Computational cameras, flagship silicon & fast charging",
      popularQuery: "Best phone for photography and long battery life",
    },
    {
      name: "Headphones",
      count: products.filter((p) => p.category === "Headphones").length,
      description: "Active noise cancelling & audiophile wireless sound",
      popularQuery: "Wireless headphones for long flights",
    },
    {
      name: "Tablet",
      count: products.filter((p) => p.category === "Tablet").length,
      description: "Drawing canvases, note-taking & 2-in-1 hybrids",
      popularQuery: "Tablet for students and note-taking",
    },
    {
      name: "Smartwatch",
      count: products.filter((p) => p.category === "Smartwatch").length,
      description: "Health metrics, fitness tracking & cardio monitors",
      popularQuery: "Smartwatch for fitness tracking and running",
    },
    {
      name: "Camera",
      count: products.filter((p) => p.category === "Camera").length,
      description: "Rugged action capture & 5.3K HDR video",
      popularQuery: "Rugged action camera for travel and outdoor sports",
    },
    {
      name: "Drone",
      count: products.filter((p) => p.category === "Drone").length,
      description: "Aerial cinematography & dual telephoto flight",
      popularQuery: "Best drone for aerial landscape photography",
    },
    {
      name: "Gaming",
      count: products.filter((p) => p.category === "Gaming").length,
      description: "4K home consoles & OLED handheld gaming",
      popularQuery: "Best gaming console for casual family gaming",
    },
  ]
}

// Category-Aware Dynamic Spec Row Extractor
export interface DynamicSpecRow {
  label: string
  value: string
}

export function getCategoryKeySpecs(product: Product): DynamicSpecRow[] {
  const ds = product.detailedSpecs || {}
  const cat = product.category.toLowerCase()

  if (cat === "laptop") {
    return [
      { label: "Display", value: ds.display?.split("(")[0]?.trim() || "15.6\" OLED" },
      { label: "Chip / CPU", value: ds.processor?.split("(")[0]?.trim() || "Multi-Core CPU" },
      { label: "Graphics", value: ds.gpu?.split("(")[0]?.trim() || "Integrated / Discrete GPU" },
      { label: "Battery", value: ds.battery?.split("(")[0]?.trim() || "All-Day Battery" },
    ]
  }
  if (cat === "headphones") {
    return [
      { label: "Noise Cancellation", value: ds.anc || "Active Noise Cancellation" },
      { label: "Battery Life", value: ds.battery?.split("(")[0]?.trim() || "20-30 Hours" },
      { label: "Codecs", value: ds.codecs || "Hi-Res Audio" },
      { label: "Weight", value: ds.weight || "Lightweight" },
    ]
  }
  if (cat === "smartphone") {
    return [
      { label: "Camera System", value: ds.camera?.split("+")[0]?.trim() || "Multi-Lens Pro Camera" },
      { label: "Display", value: ds.display?.split("(")[0]?.trim() || "OLED High Refresh" },
      { label: "Battery & Charge", value: ds.battery?.split("(")[0]?.trim() || "5,000 mAh" },
      { label: "Processor", value: ds.processor?.split("(")[0]?.trim() || "Flagship SoC" },
    ]
  }
  if (cat === "camera") {
    return [
      { label: "Video Quality", value: ds.video?.split(",")[0]?.trim() || "5.3K / 4K HDR" },
      { label: "Stabilization", value: ds.stabilization?.split("+")[0]?.trim() || "Advanced AutoBoost" },
      { label: "Waterproofing", value: ds.waterproof || "10m Waterproof" },
      { label: "Weight", value: ds.weight || "154g" },
    ]
  }
  if (cat === "drone") {
    return [
      { label: "Flight Time", value: ds.flightTime || "45 Minutes Max" },
      { label: "Camera Sensor", value: ds.camera?.split("|")[0]?.trim() || "1-inch 50MP CMOS" },
      { label: "Obstacle Sensing", value: ds.sensor || "Omnidirectional LiDAR" },
      { label: "Weight", value: ds.weight || "724g" },
    ]
  }
  if (cat === "tablet") {
    return [
      { label: "Screen", value: ds.display?.split("(")[0]?.trim() || "High-Res Touch Display" },
      { label: "Processor", value: ds.processor?.split("(")[0]?.trim() || "Desktop-Tier Silicon" },
      { label: "Stylus / Pen", value: ds.features?.[0] || "Stylus Compatible" },
      { label: "Weight", value: ds.weight || "Sub-800g" },
    ]
  }
  if (cat === "smartwatch") {
    return [
      { label: "Sensors", value: ds.features?.[1] || "ECG & Heart Rate Monitoring" },
      { label: "Battery Life", value: ds.battery?.split("(")[0]?.trim() || "18-40 Hours" },
      { label: "Water Resistance", value: ds.waterproof || "50m Swimproof" },
      { label: "Display", value: ds.display?.split("(")[0]?.trim() || "Always-On OLED" },
    ]
  }
  if (cat === "gaming") {
    return [
      { label: "Resolution & FPS", value: ds.display || ds.connectivity?.split(",")[0] || "4K 120Hz / Handheld OLED" },
      { label: "Storage", value: ds.storage?.split("(")[0]?.trim() || "High-Speed SSD" },
      { label: "Form Factor", value: ds.features?.[0] || "Stationary / Hybrid Handheld" },
      { label: "Graphics", value: ds.gpu || "Custom GPU" },
    ]
  }

  return [
    { label: "Primary Spec", value: product.specs.split(",")[0] || "Standard Specs" },
    { label: "Rating", value: `${product.rating} / 5.0 (${product.reviewCount} reviews)` },
  ]
}

// Head-to-Head Comparison Generator ("Why This Over That?")
export function generateHeadToHeadComparison(
  productA: RecommendedProduct,
  productB: RecommendedProduct
): HeadToHeadComparison {
  const advantageA: string[] = []
  const advantageB: string[] = []

  if (productA.price < productB.price) {
    advantageA.push(`$${(productB.price - productA.price).toLocaleString()} more affordable`)
  } else if (productB.price < productA.price) {
    advantageB.push(`$${(productA.price - productB.price).toLocaleString()} more affordable`)
  }

  if (productA.rating > productB.rating) {
    advantageA.push(`Higher user satisfaction rating (${productA.rating} vs ${productB.rating})`)
  } else if (productB.rating > productA.rating) {
    advantageB.push(`Higher user satisfaction rating (${productB.rating} vs ${productA.rating})`)
  }

  if (productA.highlights[0]) advantageA.push(productA.highlights[0])
  if (productB.highlights[0]) advantageB.push(productB.highlights[0])

  if (productA.highlights[1]) advantageA.push(productA.highlights[1])
  if (productB.highlights[1]) advantageB.push(productB.highlights[1])

  const verdict =
    productA.matchScore >= productB.matchScore
      ? `If prioritizing your stated criteria, ${productA.name} provides the strongest balance of features and specification alignment. Choose ${productB.name} if you specifically prefer its alternative form factor or specific strengths.`
      : `Both options represent excellent choices in the ${productA.category} category. ${productB.name} carries a slight edge in match score, while ${productA.name} offers distinct advantages in specific workflows.`

  return {
    title: `${productA.name} vs ${productB.name}`,
    verdict,
    productAAdvantage: advantageA.slice(0, 3),
    productBAdvantage: advantageB.slice(0, 3),
  }
}

// Fallback search engine with authentic budget enforcement and editorial badging
export function searchProductsFallback(query: string, maxResults = 6): RecommendedProduct[] {
  const normalizedQuery = query.toLowerCase().trim()
  const terms = normalizedQuery.split(/\s+/).filter(Boolean)

  const budgetMatch =
    normalizedQuery.match(/(?:under|below|less than|budget of|max|\$)\s*(\d+)/i) ||
    normalizedQuery.match(/(\d+)\s*(?:dollars|\$|usd)/i)
  const maxBudget = budgetMatch ? parseInt(budgetMatch[1], 10) : null

  const scoredProducts = products.map((product) => {
    let score = 50
    const reasons: string[] = []

    const textToMatch = [
      product.name,
      product.category,
      product.specs,
      product.description || "",
      product.bestFor,
      ...(product.tags || []),
      ...(product.highlights || []),
    ]
      .join(" ")
      .toLowerCase()

    let matchedTermsCount = 0
    for (const term of terms) {
      if (term.length < 2) continue
      if (textToMatch.includes(term)) {
        score += 15
        matchedTermsCount++
      }
    }

    if (
      (normalizedQuery.includes("laptop") || normalizedQuery.includes("macbook") || normalizedQuery.includes("computer")) &&
      product.category === "Laptop"
    ) {
      score += 25
      reasons.push("Matches your laptop requirement")
    } else if (
      (normalizedQuery.includes("phone") || normalizedQuery.includes("smartphone") || normalizedQuery.includes("iphone") || normalizedQuery.includes("pixel")) &&
      product.category === "Smartphone"
    ) {
      score += 25
      reasons.push("Matches your smartphone requirement")
    } else if (
      (normalizedQuery.includes("headphone") || normalizedQuery.includes("earbuds") || normalizedQuery.includes("audio") || normalizedQuery.includes("noise cancel")) &&
      product.category === "Headphones"
    ) {
      score += 25
      reasons.push("Matches your audio and noise-cancellation preferences")
    } else if (
      (normalizedQuery.includes("tablet") || normalizedQuery.includes("ipad") || normalizedQuery.includes("surface") || normalizedQuery.includes("notes")) &&
      product.category === "Tablet"
    ) {
      score += 25
      reasons.push("Matches your tablet and portable note-taking criteria")
    } else if (
      (normalizedQuery.includes("watch") || normalizedQuery.includes("smartwatch") || normalizedQuery.includes("fitness") || normalizedQuery.includes("running")) &&
      product.category === "Smartwatch"
    ) {
      score += 25
      reasons.push("Matches your smartwatch & fitness tracking needs")
    } else if (
      (normalizedQuery.includes("gaming") || normalizedQuery.includes("console") || normalizedQuery.includes("switch") || normalizedQuery.includes("playstation")) &&
      (product.category === "Gaming" || product.tags.includes("gaming"))
    ) {
      score += 25
      reasons.push("Engineered for gaming performance")
    } else if (
      (normalizedQuery.includes("camera") || normalizedQuery.includes("action") || normalizedQuery.includes("gopro") || normalizedQuery.includes("waterproof")) &&
      product.category === "Camera"
    ) {
      score += 25
      reasons.push("Designed for high-definition video capture")
    } else if (
      (normalizedQuery.includes("drone") || normalizedQuery.includes("dji") || normalizedQuery.includes("aerial")) &&
      product.category === "Drone"
    ) {
      score += 25
      reasons.push("Top tier drone for aerial footage")
    }

    let budgetStatus: "within-budget" | "above-budget" | "budget-flexible" = "budget-flexible"
    let budgetDifference = 0

    if (maxBudget !== null) {
      if (product.price <= maxBudget) {
        score += 15
        budgetStatus = "within-budget"
        reasons.push(`Comfortably fits within your $${maxBudget.toLocaleString()} budget at $${product.price.toLocaleString()}`)
      } else if (product.price <= maxBudget * 1.15) {
        score += 5
        budgetStatus = "above-budget"
        budgetDifference = product.price - maxBudget
        reasons.push(`Only $${budgetDifference.toLocaleString()} above your $${maxBudget.toLocaleString()} target, offering strong feature value`)
      } else {
        score -= 30
        budgetStatus = "above-budget"
        budgetDifference = product.price - maxBudget
      }
    }

    if ((normalizedQuery.includes("travel") || normalizedQuery.includes("flight") || normalizedQuery.includes("portable")) && (product.tags.includes("travel") || product.tags.includes("portable") || product.tags.includes("lightweight"))) {
      score += 10
      reasons.push("Great for travel and portability")
    }
    if ((normalizedQuery.includes("battery") || normalizedQuery.includes("long flight")) && (product.tags.includes("battery") || product.tags.includes("long-battery"))) {
      score += 10
      reasons.push("Strong battery longevity")
    }
    if ((normalizedQuery.includes("coding") || normalizedQuery.includes("programming") || normalizedQuery.includes("developer")) && product.tags.includes("coding")) {
      score += 15
      reasons.push("Optimized for programming workflows")
    }
    if ((normalizedQuery.includes("student") || normalizedQuery.includes("university") || normalizedQuery.includes("school")) && product.tags.includes("students")) {
      score += 15
      reasons.push("Ideal choice for university study and notes")
    }
    if ((normalizedQuery.includes("budget") || normalizedQuery.includes("affordable") || normalizedQuery.includes("cheap")) && (product.tags.includes("budget") || product.tags.includes("value") || product.price < 600)) {
      score += 15
      reasons.push("Outstanding price-to-performance value")
    }

    let matchScore = Math.min(98, Math.max(68, score))

    if (matchedTermsCount === 0 && reasons.length === 0) {
      matchScore = 0
    }

    if (maxBudget !== null && product.price > maxBudget * 1.3) {
      matchScore = 0
    }

    const defaultReason = product.highlights[0]
      ? `${product.bestFor}. ${product.highlights[0]}`
      : `Recommended product matching ${product.category.toLowerCase()} specifications.`

    const reason = reasons.length > 0 ? reasons.join(". ") + "." : defaultReason

    return {
      ...product,
      matchScore,
      reason,
      strengths: product.highlights.slice(0, 3),
      considerations: product.considerations.slice(0, 2),
      bestForBadge: product.bestFor,
      budgetStatus,
      budgetDifference,
    }
  })

  const validMatches = scoredProducts.filter((p) => p.matchScore > 0)
  validMatches.sort((a, b) => b.matchScore - a.matchScore || b.rating - a.rating)

  // Assign Commercial Editorial Badges based on ranking & price
  return validMatches.slice(0, maxResults).map((product, idx) => {
    let editorialBadge: CommercialEditorialBadge | undefined
    if (idx === 0) editorialBadge = "Best Overall"
    else if (product.price < 600 || product.tags.includes("budget")) editorialBadge = "Best Value"
    else if (product.tags.includes("lightweight") || product.tags.includes("portable") || product.tags.includes("travel")) editorialBadge = "Best for Portability"
    else if (product.tags.includes("high-performance") || product.tags.includes("m3-max") || product.tags.includes("rtx4090")) editorialBadge = "Best Performance"
    else editorialBadge = "Best Value"

    let decisionScoreLabel: "Top Choice" | "Strong Fit" | "Good Alternative" = "Good Alternative"
    if (product.matchScore >= 92) decisionScoreLabel = "Top Choice"
    else if (product.matchScore >= 80) decisionScoreLabel = "Strong Fit"

    return {
      ...product,
      editorialBadge,
      decisionScoreLabel,
    }
  })
}
