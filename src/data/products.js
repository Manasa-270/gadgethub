/**
 * Catalogue records retain the original IDs so browser-persisted cart,
 * wishlist, and comparison entries continue to resolve. Values carried over
 * from the original prototype are not manufacturer-verified; see dataStatus.
 * Unknown facts are represented as null/empty collections, never inferred.
 */
const legacyBrandById = {
  'everyday-smartphone': 'Samsung', 'premium-smartphone': 'Apple',
  'performance-laptop': 'Lenovo', 'gaming-laptop': 'ASUS',
  'wireless-headphones': 'Sony', smartwatch: 'Samsung',
  'gaming-controller': 'Sony', 'portable-tablet': 'Apple',
  'mirrorless-camera': 'Canon', 'everyday-tech-hub': 'Anker',
  earbuds: 'JBL', 'smart-home-starter': 'JBL', 'studio-monitor': 'LG',
  'compact-keyboard': 'Logitech', 'wireless-mouse': 'Logitech',
  'action-camera': 'GoPro', 'camera-tripod': 'Manfrotto',
  'camera-microphone': 'Shure', 'ring-light': 'Godox',
  'studio-light-kit': 'Godox', 'laptop-stand': 'Portronics',
  'portable-power-bank': 'Anker', 'usb-charger': 'Anker',
  'wireless-microphone': 'Rode'
};

const categoryLabels = {
  mobiles: 'Mobiles', computers: 'Computers', tablets: 'Tablets',
  audio: 'Audio', 'power-charging': 'Power & Charging',
  wearables: 'Wearables', gaming: 'Gaming',
  'camera-creator-gear': 'Camera & Creator Gear', accessories: 'Accessories'
};

const purposeById = {
  'everyday-smartphone': 'everyday', 'premium-smartphone': 'everyday',
  'performance-laptop': 'work', 'gaming-laptop': 'entertainment',
  'wireless-headphones': 'entertainment', smartwatch: 'everyday',
  'gaming-controller': 'entertainment', 'portable-tablet': 'work',
  'mirrorless-camera': 'creation', 'everyday-tech-hub': 'work',
  earbuds: 'everyday', 'smart-home-starter': 'entertainment',
  'studio-monitor': 'work', 'compact-keyboard': 'work', 'wireless-mouse': 'work',
  'action-camera': 'creation', 'camera-tripod': 'creation',
  'camera-microphone': 'creation', 'ring-light': 'creation',
  'studio-light-kit': 'creation', 'laptop-stand': 'work',
  'portable-power-bank': 'travel', 'usb-charger': 'everyday',
  'wireless-microphone': 'creation'
};

const categoryAndSubcategory = {
  'everyday-smartphone': ['mobiles', 'Smartphones'],
  'premium-smartphone': ['mobiles', 'Smartphones'],
  'performance-laptop': ['computers', 'Laptops'],
  'gaming-laptop': ['computers', 'Laptops'],
  'wireless-headphones': ['audio', 'Headphones'],
  smartwatch: ['wearables', 'Smartwatches'],
  'gaming-controller': ['gaming', 'Controllers'],
  'portable-tablet': ['tablets', 'Tablets'],
  'mirrorless-camera': ['camera-creator-gear', 'Cameras'],
  'everyday-tech-hub': ['accessories', 'USB hubs'],
  earbuds: ['audio', 'Earbuds'],
  'smart-home-starter': ['audio', 'Speakers'],
  'studio-monitor': ['computers', 'Monitors'],
  'compact-keyboard': ['accessories', 'Keyboards'],
  'wireless-mouse': ['accessories', 'Mice'],
  'action-camera': ['camera-creator-gear', 'Action cameras'],
  'camera-tripod': ['camera-creator-gear', 'Tripods'],
  'camera-microphone': ['camera-creator-gear', 'Microphones'],
  'ring-light': ['camera-creator-gear', 'Lighting'],
  'studio-light-kit': ['camera-creator-gear', 'Lighting kits'],
  'laptop-stand': ['accessories', 'Laptop stands'],
  'portable-power-bank': ['power-charging', 'Power banks'],
  'usb-charger': ['power-charging', 'Wall chargers'],
  'wireless-microphone': ['camera-creator-gear', 'Microphones']
};

const rawProducts = [
  ['everyday-smartphone', 'Smartphone', 24999, 'smartphone.webp', 'A smartphone listing.', 'mid-range'],
  ['premium-smartphone', 'Smartphone', 74999, 'premium-smartphone-closeup.jpg', 'A smartphone listing.', 'premium'],
  ['performance-laptop', 'Laptop', 59999, 'laptop.webp', 'A laptop listing.', 'mid-range'],
  ['gaming-laptop', 'Gaming laptop', 79999, 'gaming-laptop.jpg', 'A gaming laptop listing.', 'premium'],
  ['wireless-headphones', 'Wireless headphones', 4999, 'headphones.webp', 'Over-ear headphones listing.', 'budget'],
  ['smartwatch', 'Smartwatch', 3999, 'smartwatch.webp', 'A smartwatch listing.', 'budget'],
  ['gaming-controller', 'Game controller', 3499, 'gaming.webp', 'A gaming controller listing.', 'budget'],
  ['portable-tablet', 'Tablet', 29999, 'tablet.webp', 'A tablet listing.', 'mid-range'],
  ['mirrorless-camera', 'Mirrorless camera', 69999, 'camera.webp', 'A mirrorless camera listing.', 'premium'],
  ['everyday-tech-hub', 'Multiport USB hub', 2499, 'usb-hub.webp', 'A USB hub listing.', 'budget'],
  ['earbuds', 'Wireless earbuds', 2999, 'earbuds.webp', 'In-ear audio listing.', 'budget'],
  ['smart-home-starter', 'Portable Bluetooth speaker', 3499, 'speaker.webp', 'A portable speaker listing.', 'budget'],
  ['studio-monitor', 'Desktop monitor', 18999, 'monitor.webp', 'A desktop monitor listing.', 'mid-range'],
  ['compact-keyboard', 'Compact keyboard', 2499, 'keyboard.webp', 'A compact keyboard listing.', 'budget'],
  ['wireless-mouse', 'Wireless mouse', 1299, 'mouse.webp', 'A wireless mouse listing.', 'budget'],
  ['action-camera', 'Action camera', 14999, 'action-camera.webp', 'An action camera listing.', 'mid-range'],
  ['camera-tripod', 'Camera tripod', 3999, 'tripod.webp', 'A camera tripod listing.', 'budget'],
  ['camera-microphone', 'Studio microphone', 3499, 'studio-microphone.webp', 'A studio microphone listing.', 'budget'],
  ['ring-light', 'Ring light', 2499, 'ring-light.webp', 'A ring light listing.', 'budget'],
  ['studio-light-kit', 'Studio light kit', 8999, 'studio-setup.webp', 'A studio light kit listing.', 'mid-range'],
  ['laptop-stand', 'Adjustable laptop stand', 2499, 'laptop-stand.webp', 'An adjustable laptop stand listing.', 'budget'],
  ['portable-power-bank', 'Portable power bank', 2999, 'power-bank.webp', 'A portable power bank listing.', 'budget'],
  ['usb-charger', 'USB charger adapter', 1499, 'charger.webp', 'A USB charger listing.', 'budget'],
  ['wireless-microphone', 'Wireless microphone', 4999, 'wireless-microphone.webp', 'A wireless microphone listing.', 'budget']
];

const baseProducts = rawProducts.map(([id, name, price, filename, description, priceSegment]) => {
  const [category, subcategory] = categoryAndSubcategory[id];
  const brand = legacyBrandById[id] || null;
  return {
    id,
    brand,
    model: null,
    name,
    category,
    categoryLabel: categoryLabels[category],
    subcategory,
    price,
    priceSegment,
    image: `/original/assets/products/${filename}`,
    description,
    specifications: {},
    compatibility: category === 'power-charging'
      ? { ports: null, output: null, chargingProtocols: [], compatibleDevices: [] }
      : null,
    purpose: purposeById[id] || 'everyday',
    variants: [],
    availabilityStatus: 'unverified',
    // Source names/prices/brands were supplied by the original prototype and
    // do not include manufacturer or seller references for verification.
    dataStatus: {
      verified: false,
      fieldsToVerify: ['brand', 'model', 'price', 'specifications', 'availability']
    }
  };
});

const researchedProductUpdates = {
  'premium-smartphone': {
    name: 'Apple iPhone 16, 128 GB, Black (A3287)',
    model: 'iPhone 16',
    manufacturerModelIdentifier: 'A3287',
    manufacturerSku: null,
    sellerSku: null,
    price: 89900,
    priceStatus: 'research-snapshot',
    priceResearchDate: '2026-12-20',
    priceSourceUrl: 'https://www.apple.com/in/shop/buy-iphone/iphone-16',
    priceNote: 'Apple India listed the 128 GB model at this price on the research date. This is not a live quote.',
    priceSegment: 'premium',
    description: '128 GB iPhone 16 in Black with the A18 chip, a 6.1-inch Super Retina XDR display and USB-C.',
    specifications: {
      colour: 'Black',
      storage: '128 GB',
      display: '6.1-inch Super Retina XDR OLED, 2556 × 1179 pixels, 460 ppi',
      processor: 'Apple A18',
      rearCamera: '48 MP Fusion main camera and 12 MP Ultra Wide camera',
      connector: 'USB-C; USB 2 data transfer',
      wirelessCharging: 'MagSafe up to 25 W; Qi2 up to 25 W'
    },
    compatibility: {
      charging: 'USB-C charging. Apple specifies a 20 W or higher adapter for its stated fast-charge test; adapter is separate.',
      wirelessCharging: 'MagSafe and Qi2 compatible'
    },
    variants: [{ colour: 'Black', storage: '128 GB', modelIdentifier: 'A3287' }],
    warranty: { duration: 'One-year limited manufacturer warranty', sourceUrl: 'https://www.apple.com/in/shop/help/returns_refund' },
    availabilityStatus: 'Apple India product page found; local stock and delivery are unverified',
    manufacturerSourceUrls: [
      'https://www.apple.com/in/iphone-16/specs/',
      'https://support.apple.com/en-in/108044',
      'https://www.apple.com/in/shop/buy-iphone/iphone-16'
    ],
    verificationStatus: {
      specifications: { status: 'manufacturer-verified', sourceUrl: 'https://www.apple.com/in/iphone-16/specs/' },
      pricing: { status: 'dated-research-snapshot', date: '2026-12-20', sourceUrl: 'https://www.apple.com/in/shop/buy-iphone/iphone-16' },
      image: { status: 'existing-image-needs-exact-model-verification', sourceUrl: 'https://www.apple.com/in/iphone-16/' },
      availability: { status: 'not-location-verified', sourceUrl: 'https://www.apple.com/in/shop/buy-iphone/iphone-16' },
      warranty: { status: 'manufacturer-documented', sourceUrl: 'https://www.apple.com/in/shop/help/returns_refund' }
    },
    dataStatus: { verified: false, fieldsToVerify: ['existing image', 'location-specific availability'] }
  },
  'performance-laptop': {
    name: 'Lenovo IdeaPad Slim 3 Gen 8 (82XQ01S3IN)',
    model: 'IdeaPad Slim 3 Gen 8 (15-inch AMD)',
    manufacturerModelIdentifier: '82XQ',
    manufacturerSku: '82XQ01S3IN',
    sellerSku: '82XQ01S3IN',
    price: null,
    priceStatus: 'unverified',
    priceResearchDate: '2026-12-20',
    priceSegment: 'mid-range',
    description: 'Arctic Grey 15.6-inch IdeaPad Slim 3 Gen 8 with Ryzen 3 7320U, 8 GB memory and 512 GB SSD.',
    specifications: {
      colour: 'Arctic Grey',
      processor: 'AMD Ryzen 3 7320U',
      memory: '8 GB LPDDR5-5500, soldered',
      storage: '512 GB M.2 2242 PCIe QLC SSD',
      graphics: 'Integrated AMD Radeon 610M',
      display: '15.6-inch FHD (1920 × 1080), TN, 60 Hz, 250 nits',
      operatingSystem: 'Windows 11 Home Single Language 64-bit'
    },
    compatibility: null,
    variants: [{ colour: 'Arctic Grey', memory: '8 GB', storage: '512 GB', manufacturerSku: '82XQ01S3IN' }],
    availabilityStatus: '82XQ01S3IN product page was available, but current price and delivery were not verified',
    manufacturerSourceUrls: [
      'https://www.lenovo.com/in/en/p/laptops/ideapad/ideapad-s-series/ideapad-slim-3-gen-8-15-inch-amd/len101i0073',
      'https://store.lenovo.com/in/en/ideapad-slim-3-gen-8-39-62cms-amd-r5-arctic-grey-82xq008gin-1114-1.html'
    ],
    verificationStatus: {
      specifications: { status: 'manufacturer-verified-for-part-number', sourceUrl: 'https://www.lenovo.com/in/en/p/laptops/ideapad/ideapad-s-series/ideapad-slim-3-gen-8-15-inch-amd/len101i0073' },
      pricing: { status: 'unverified', date: '2026-12-20' },
      image: { status: 'existing-image-needs-exact-model-verification', sourceUrl: 'https://www.lenovo.com/in/en/p/laptops/ideapad/ideapad-s-series/ideapad-slim-3-gen-8-15-inch-amd/len101i0073' },
      availability: { status: 'location-and-time-dependent', sourceUrl: 'https://www.lenovo.com/in/en/p/laptops/ideapad/ideapad-s-series/ideapad-slim-3-gen-8-15-inch-amd/len101i0073' },
      warranty: { status: 'not-verified' }
    },
    dataStatus: { verified: false, fieldsToVerify: ['existing image', 'location-specific availability', 'warranty'] }
  },
  'gaming-laptop': {
    name: 'ASUS TUF Gaming A15 FA506NCQ-IN081WS',
    model: 'TUF Gaming A15 FA506NCQ-IN081WS',
    manufacturerModelIdentifier: 'FA506NCQ-IN081WS',
    manufacturerSku: '90NR0R17-M00020',
    sellerSku: '90NR0R17-M00020',
    price: 105990,
    priceStatus: 'research-snapshot',
    priceResearchDate: '2026-12-20',
    priceSourceUrl: 'https://in.store.asus.com/asus-tuf-gaming-a15-fa506ncq-in081ws-gaming-laptop.html',
    priceNote: 'ASUS India Store snapshot price. Final price and delivery depend on the purchase page and postcode; not a live quote.',
    priceSegment: 'premium',
    description: 'Graphite Black TUF Gaming A15 with Ryzen 7 170, RTX 3050 graphics, 16 GB DDR5 memory and 512 GB SSD.',
    specifications: {
      colour: 'Graphite Black',
      processor: 'AMD Ryzen 7 170, 8 cores / 16 threads',
      graphics: 'NVIDIA GeForce RTX 3050 Laptop GPU, 4 GB GDDR6',
      memory: '16 GB DDR5-4800',
      storage: '512 GB PCIe 4.0 NVMe SSD',
      display: '15.6-inch FHD (1920 × 1080), 144 Hz, 250 nits',
      operatingSystem: 'Windows 11 Home'
    },
    compatibility: null,
    variants: [{ colour: 'Graphite Black', memory: '16 GB', storage: '512 GB', graphics: 'RTX 3050 4 GB', manufacturerSku: '90NR0R17-M00020' }],
    warranty: { duration: 'One-year manufacturer limited warranty', sourceUrl: 'https://in.store.asus.com/asus-tuf-gaming-a15-fa506ncq-in081ws-gaming-laptop.html' },
    availabilityStatus: 'ASUS India page requires postcode confirmation; local stock is unverified',
    manufacturerSourceUrls: ['https://in.store.asus.com/asus-tuf-gaming-a15-fa506ncq-in081ws-gaming-laptop.html'],
    verificationStatus: {
      specifications: { status: 'manufacturer-verified-for-part-number', sourceUrl: 'https://in.store.asus.com/asus-tuf-gaming-a15-fa506ncq-in081ws-gaming-laptop.html' },
      pricing: { status: 'dated-research-snapshot', date: '2026-12-20', sourceUrl: 'https://in.store.asus.com/asus-tuf-gaming-a15-fa506ncq-in081ws-gaming-laptop.html' },
      image: { status: 'existing-image-needs-exact-model-verification', sourceUrl: 'https://in.store.asus.com/asus-tuf-gaming-a15-fa506ncq-in081ws-gaming-laptop.html' },
      availability: { status: 'postcode-dependent', sourceUrl: 'https://in.store.asus.com/asus-tuf-gaming-a15-fa506ncq-in081ws-gaming-laptop.html' },
      warranty: { status: 'manufacturer-documented', sourceUrl: 'https://in.store.asus.com/asus-tuf-gaming-a15-fa506ncq-in081ws-gaming-laptop.html' }
    },
    dataStatus: { verified: false, fieldsToVerify: ['existing image', 'postcode-specific availability'] }
  },
  'portable-tablet': {
    name: 'Apple iPad 11-inch A16, 128 GB Wi-Fi, Blue',
    model: 'iPad 11-inch (A16)',
    manufacturerModelIdentifier: 'A3354 (Wi-Fi model)',
    manufacturerSku: null,
    sellerSku: 'MD4A4HN/A (Reliance Digital listing; Apple retail SKU not confirmed)',
    price: 49900,
    priceStatus: 'research-snapshot',
    priceResearchDate: '2026-12-20',
    priceSourceUrl: 'https://www.apple.com/in/shop/buy-ipad/ipad',
    priceNote: 'Apple India listed 128 GB Wi-Fi at this price in the research snapshot. This is not a live quote.',
    priceSegment: 'mid-range',
    description: 'Blue 128 GB Wi-Fi iPad with the A16 chip, an 11-inch Liquid Retina display and USB-C.',
    specifications: {
      colour: 'Blue',
      storage: '128 GB',
      connectivity: 'Wi-Fi',
      processor: 'Apple A16, 5-core CPU',
      display: '11-inch Liquid Retina, 2360 × 1640 pixels, 264 ppi, 500 nits',
      cameras: '12 MP Wide rear; 12 MP landscape Centre Stage front',
      wireless: 'Wi-Fi 6 and Bluetooth 5.3',
      connector: 'USB-C, USB 2 data transfer'
    },
    compatibility: {
      stylus: 'Supports Apple Pencil (USB-C); first-generation Apple Pencil requires a USB-C to Apple Pencil Adapter for pairing and charging.'
    },
    variants: [{ colour: 'Blue', storage: '128 GB', connectivity: 'Wi-Fi', sellerSku: 'MD4A4HN/A' }],
    warranty: { duration: 'One-year limited manufacturer warranty', sourceUrl: 'https://www.apple.com/in/shop/help/returns_refund' },
    availabilityStatus: 'Apple India buy page lists this configuration; local stock and delivery are unverified',
    manufacturerSourceUrls: [
      'https://www.apple.com/in/ipad-11/specs/',
      'https://www.apple.com/in/shop/buy-ipad/ipad',
      'https://support.apple.com/en-in/122240',
      'https://www.apple.com/in/shop/help/returns_refund'
    ],
    verificationStatus: {
      specifications: { status: 'manufacturer-verified', sourceUrl: 'https://www.apple.com/in/ipad-11/specs/' },
      pricing: { status: 'dated-research-snapshot', date: '2026-12-20', sourceUrl: 'https://www.apple.com/in/shop/buy-ipad/ipad' },
      image: { status: 'existing-image-needs-exact-model-verification', sourceUrl: 'https://www.apple.com/in/ipad-11/' },
      availability: { status: 'not-location-verified', sourceUrl: 'https://www.apple.com/in/shop/buy-ipad/ipad' },
      warranty: { status: 'manufacturer-documented', sourceUrl: 'https://www.apple.com/in/shop/help/returns_refund' }
    },
    dataStatus: { verified: false, fieldsToVerify: ['manufacturer retail SKU', 'existing image', 'location-specific availability'] }
  },
  earbuds: {
    name: 'JBL Wave Buds 2, White',
    model: 'Wave Buds 2',
    manufacturerModelIdentifier: 'JBL Wave Buds 2',
    manufacturerSku: 'JBLWBUDS2WHT',
    sellerSku: 'JBLWBUDS2WHT',
    price: 2799,
    priceStatus: 'research-snapshot',
    priceResearchDate: '2026-12-20',
    priceSourceUrl: 'https://in.jbl.com/WAVE-BUDS-2.html?dwvar_WAVE-BUDS-2_color=White-GLOBAL-Current',
    priceNote: 'JBL India page displayed this price and an in-stock message for major cities in the research snapshot. Recheck before purchase.',
    priceSegment: 'budget',
    description: 'White true-wireless earbuds with 8 mm drivers, Active Noise Cancelling and Bluetooth 5.3.',
    specifications: {
      colour: 'White',
      driverSize: '8 mm',
      microphones: '4 total (two per earbud)',
      bluetooth: 'Bluetooth 5.3',
      waterResistance: 'IP54 earbuds; IPX2 charging case',
      playback: 'Up to 10 hours earbuds plus 30 hours case with ANC off; up to 8 hours with ANC on',
      chargingTime: 'Approximately 2 hours from empty'
    },
    compatibility: {
      bluetooth: 'Bluetooth audio; supports multipoint pairing with two devices. Available controls/features depend on the connected device and JBL Headphones app support.'
    },
    variants: [{ colour: 'White', manufacturerSku: 'JBLWBUDS2WHT' }],
    availabilityStatus: 'JBL India page snapshot showed in stock for major cities; not a live stock guarantee',
    manufacturerSourceUrls: [
      'https://in.jbl.com/WAVE-BUDS-2.html?dwvar_WAVE-BUDS-2_color=White-GLOBAL-Current',
      'https://in.jbl.com/on/demandware.static/-/Sites-masterCatalog_Harman/default/dw063db92f/pdfs/JBL_Wave_Buds_2_Specsheet_EN.pdf'
    ],
    verificationStatus: {
      specifications: { status: 'manufacturer-verified', sourceUrl: 'https://in.jbl.com/WAVE-BUDS-2.html?dwvar_WAVE-BUDS-2_color=White-GLOBAL-Current' },
      pricing: { status: 'dated-research-snapshot', date: '2026-12-20', sourceUrl: 'https://in.jbl.com/WAVE-BUDS-2.html?dwvar_WAVE-BUDS-2_color=White-GLOBAL-Current' },
      image: { status: 'existing-image-needs-exact-model-verification', sourceUrl: 'https://in.jbl.com/WAVE-BUDS-2.html?dwvar_WAVE-BUDS-2_color=White-GLOBAL-Current' },
      availability: { status: 'manufacturer-page-snapshot; major-city delivery only', sourceUrl: 'https://in.jbl.com/WAVE-BUDS-2.html?dwvar_WAVE-BUDS-2_color=White-GLOBAL-Current' },
      warranty: { status: 'not-verified' }
    },
    dataStatus: { verified: false, fieldsToVerify: ['existing image', 'current price', 'current availability', 'warranty'] }
  },
  'everyday-smartphone': {
    name: 'Samsung Galaxy A35 5G, 8 GB / 128 GB, Awesome Iceblue', model: 'Galaxy A35 5G', manufacturerModelIdentifier: 'SM-A356E', manufacturerSku: 'SM-A356ELBJINS', price: null, priceStatus: 'unverified', priceResearchDate: '2026-12-20',
    description: '8 GB RAM and 128 GB storage Galaxy A35 5G in Awesome Iceblue, with a vivid Super AMOLED display and versatile triple-camera system.',
    specifications: { display: '16.83 cm (6.6-inch) FHD+ Super AMOLED, 120 Hz', cameras: '50 MP + 8 MP + 5 MP rear; 13 MP front', weight: '209 g', cellular: '5G' },
    compatibility: null, variants: [{ colour: 'Awesome Iceblue', memory: '8 GB', storage: '128 GB', manufacturerSku: 'SM-A356ELBJINS' }], availabilityStatus: 'Samsung product page was marked Not for sale in the research snapshot; current availability unavailable',
    manufacturerSourceUrls: ['https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a35-5g-awesome-iceblue-128gb-sm-a356elbjins/'],
    verificationStatus: { specifications: { status: 'manufacturer-verified-for-listed-configuration', sourceUrl: 'https://www.samsung.com/in/smartphones/galaxy-a/galaxy-a35-5g-awesome-iceblue-128gb-sm-a356elbjins/' }, pricing: { status: 'unverified', date: '2026-12-20' }, image: { status: 'existing-image-is-illustrative; exact-model-match-and-reuse-rights-unverified' }, availability: { status: 'not-location-verified' }, warranty: { status: 'India terms not verified' } },
    dataStatus: { verified: false, fieldsToVerify: ['price', 'availability', 'warranty', 'exact-model image and image reuse rights'] }
  },
  'wireless-headphones': {
    name: 'Sony WH-CH520 Wireless Headphones, Black', model: 'WH-CH520', manufacturerModelIdentifier: 'WH-CH520', manufacturerSku: 'WH-CH520/BZ IN', price: null, priceStatus: 'unverified', priceResearchDate: '2026-12-20',
    description: 'Black Sony WH-CH520 wireless on-ear headphones. Current seller availability and exact local image are unverified.',
    specifications: { driver: '30 mm', bluetooth: 'Bluetooth 5.2', codecs: 'SBC, AAC', playback: 'Up to 50 hours (manufacturer claim)', charging: 'USB Type-C; approx. 3 hours' },
    compatibility: { bluetooth: 'Bluetooth profiles A2DP, AVRCP, HFP and HSP; codecs SBC and AAC.' }, variants: [{ colour: 'Black', manufacturerSku: 'WH-CH520/BZ IN' }], availabilityStatus: 'Current India stock and delivery not verified',
    manufacturerSourceUrls: ['https://www.sony.co.in/headphones/products/wh-ch520', 'https://www.sony.co.in/electronics/support/wireless-headphones-bluetooth-headphones/wh-ch520/specifications'],
    verificationStatus: { specifications: { status: 'manufacturer-verified', sourceUrl: 'https://www.sony.co.in/electronics/support/wireless-headphones-bluetooth-headphones/wh-ch520/specifications' }, pricing: { status: 'unverified', date: '2026-12-20', sourceUrl: 'https://www.sony.co.in/headphones/products/wh-ch520' }, image: { status: 'existing-image-is-illustrative; exact-model-match-and-reuse-rights-unverified' }, availability: { status: 'not-location-verified' }, warranty: { status: 'India terms not verified' } },
    dataStatus: { verified: false, fieldsToVerify: ['current price', 'availability', 'warranty', 'exact-model image and image reuse rights'] }
  },
  smartwatch: {
    name: 'Samsung Galaxy Watch FE 40 mm Bluetooth, Silver', model: 'Galaxy Watch FE 40 mm Bluetooth', manufacturerModelIdentifier: 'SM-R861', manufacturerSku: 'SM-R861NZSAINS', price: null, priceStatus: 'unverified', priceResearchDate: '2026-12-20',
    description: '40 mm Bluetooth Galaxy Watch FE in Silver. India price, stock and included-band configuration require confirmation.',
    specifications: { display: '1.2-inch Super AMOLED, 396 × 396', processor: 'Dual-core, 1.18 GHz', memory: '1.5 GB RAM; 16 GB storage', battery: '247 mAh', connectivity: 'Bluetooth 5.3; Wi-Fi; NFC; GPS', durability: '5 ATM' },
    compatibility: { phone: 'Phone and feature compatibility can vary; verify the supported phone and OS requirements with Samsung before purchase.' }, variants: [{ colour: 'Silver', size: '40 mm', connectivity: 'Bluetooth', manufacturerSku: 'SM-R861NZSAINS' }], availabilityStatus: 'Samsung product page was marked Not for sale in the research snapshot; current availability unavailable',
    manufacturerSourceUrls: ['https://www.samsung.com/in/watches/galaxy-watch/galaxy-watch-fe-40mm-silver-bluetooth-sm-r861nzsains/'],
    verificationStatus: { specifications: { status: 'manufacturer-verified-for-listed-configuration', sourceUrl: 'https://www.samsung.com/in/watches/galaxy-watch/galaxy-watch-fe-40mm-silver-bluetooth-sm-r861nzsains/' }, pricing: { status: 'unverified', date: '2026-12-20' }, image: { status: 'existing-image-is-illustrative; exact-model-match-and-reuse-rights-unverified' }, availability: { status: 'not-location-verified' }, warranty: { status: 'India terms not verified' } },
    dataStatus: { verified: false, fieldsToVerify: ['price', 'availability', 'warranty', 'exact-model image and image reuse rights'] }
  },
  'gaming-controller': {
    name: 'Sony DualSense Wireless Controller for PlayStation 5', model: 'DualSense Wireless Controller', manufacturerModelIdentifier: 'CFI-ZCT1W', manufacturerSku: null, price: null, priceStatus: 'unverified', priceResearchDate: '2026-12-20',
    description: 'Sony DualSense wireless game controller. Compatible feature support depends on the platform, software and game.',
    specifications: { battery: 'Built-in lithium-ion, 1,560 mAh', mass: 'Approx. 280 g', controls: 'Haptic feedback and adaptive triggers; feature use depends on supported games', connection: 'Bluetooth / USB connection (platform-dependent)' },
    compatibility: { platform: 'Sony describes the product as a PS5 controller. Other-device support and game features vary; confirm platform requirements before purchase.' }, variants: [], availabilityStatus: 'India stock and seller delivery not verified',
    manufacturerSourceUrls: ['https://www.playstation.com/en-in/accessories/dualsense-wireless-controller/', 'https://www.playstation.com/en-in/support/hardware/dualsense-controller-support/', 'https://www.playstation.com/content/dam/global_pdc/en-in/corporate/support/manuals/accessories/ps5-accessories/dualsense-wireless-controller-cfi-zct1w/bond-6a/CFI-ZCT2_PS5_Wireless%20Controller_Instruction_Manual%24en-in.pdf'],
    verificationStatus: { specifications: { status: 'manufacturer-documented', sourceUrl: 'https://www.playstation.com/content/dam/global_pdc/en-in/corporate/support/manuals/accessories/ps5-accessories/dualsense-wireless-controller-cfi-zct1w/bond-6a/CFI-ZCT2_PS5_Wireless%20Controller_Instruction_Manual%24en-in.pdf' }, pricing: { status: 'unverified', date: '2026-12-20' }, image: { status: 'existing-image-is-illustrative; exact-model-match-and-reuse-rights-unverified' }, availability: { status: 'not-location-verified' }, warranty: { status: 'India terms not verified' } },
    dataStatus: { verified: false, fieldsToVerify: ['exact revision/SKU', 'price', 'availability', 'warranty', 'exact-model image and image reuse rights'] }
  },
  'mirrorless-camera': {
    name: 'Canon EOS R50 with RF-S18-45mm F4.5-6.3 IS STM Lens Kit', model: 'EOS R50 + RF-S18-45mm F4.5-6.3 IS STM', manufacturerModelIdentifier: 'EOS R50', manufacturerSku: null, price: 65990, priceStatus: 'research-snapshot', priceResearchDate: '2026-12-20', priceSourceUrl: 'https://shop.in.canon/photography/interchangeable-lens-cameras.html?p=2', priceNote: 'Canon India online store listed ₹65,990 for this lens-kit configuration in the research snapshot and showed it out of stock; price is not a current offer.',
    description: 'Canon EOS R50 mirrorless camera with the RF-S18-45mm IS STM lens kit; Canon India store snapshot showed out of stock.',
    specifications: { sensor: 'Approx. 24.2 MP APS-C CMOS', video: '4K 30p (6K oversampled); Full HD up to 120p', autofocus: 'Dual Pixel CMOS AF II / EOS iTR AF X', burst: 'Up to 15 fps', lens: 'RF-S18-45mm F4.5-6.3 IS STM kit lens' },
    compatibility: { mount: 'RF mount; Canon documents EF and EF-S lens use with an EF-EOS R mount adapter, excluding EF-M lenses.' }, variants: [{ kitLens: 'RF-S18-45mm F4.5-6.3 IS STM' }], availabilityStatus: 'Canon India store snapshot showed out of stock; current availability not verified',
    manufacturerSourceUrls: ['https://in.canon/en/consumer/eos-r50/rf-s18-45mm-f-4-5-6-3-is-stm/product', 'https://shop.in.canon/photography/interchangeable-lens-cameras.html?p=2', 'https://cam.start.canon/en/C011/manual/html/UG-11_Reference_0090.html'],
    verificationStatus: { specifications: { status: 'manufacturer-verified-for-kit', sourceUrl: 'https://in.canon/en/consumer/eos-r50/rf-s18-45mm-f-4-5-6-3-is-stm/product' }, pricing: { status: 'dated-store-snapshot; listed-out-of-stock', date: '2026-12-20', sourceUrl: 'https://shop.in.canon/photography/interchangeable-lens-cameras.html?p=2' }, image: { status: 'existing-image-is-illustrative; exact-model-match-and-reuse-rights-unverified' }, availability: { status: 'manufacturer-store-snapshot-out-of-stock' }, warranty: { status: 'India terms not verified' } },
    dataStatus: { verified: false, fieldsToVerify: ['current price', 'availability', 'warranty', 'exact-model image and image reuse rights'] }
  },
  'everyday-tech-hub': {
    name: 'Anker PowerExpand+ 7-in-1 USB-C PD Ethernet Hub (A8352)', model: 'PowerExpand+ 7-in-1 USB-C PD Ethernet Hub', manufacturerModelIdentifier: 'A8352', manufacturerSku: 'A8352', price: null, priceStatus: 'unverified', priceResearchDate: '2026-12-20',
    description: 'Anker 7-in-1 USB-C hub with Ethernet, display and card-reader ports. Host-port capabilities are required for some functions.',
    specifications: { ports: '2× USB-A 5 Gbps; USB-C PD-IN; HDMI; Gigabit Ethernet; SD and microSD readers', display: 'HDMI up to 4K at 30 Hz (manufacturer notes 2K at 60 Hz)', power: 'Up to 48 W pass-through with supported 60 W input; hub reserves power', data: 'USB 3.0, up to 5 Gbps' },
    compatibility: { host: 'Compatible laptop USB-C must support Power Delivery and DisplayPort Alt Mode for stated functions. Manufacturer lists some device exclusions; check the source before use.' }, variants: [], availabilityStatus: 'Current India stock and delivery not verified',
    manufacturerSourceUrls: ['https://www.anker.com/eu-en/products/a8352', 'https://service.anker.com/product-description/a085g000004x2CcAAI'],
    verificationStatus: { specifications: { status: 'manufacturer-documented', sourceUrl: 'https://www.anker.com/eu-en/products/a8352' }, pricing: { status: 'India price unverified', date: '2026-12-20' }, image: { status: 'existing-image-is-illustrative; exact-model-match-and-reuse-rights-unverified' }, availability: { status: 'India availability unverified' }, warranty: { status: 'India warranty terms not verified' } },
    dataStatus: { verified: false, fieldsToVerify: ['India price', 'India availability and warranty', 'exact-model image and image reuse rights'] }
  },
  'smart-home-starter': {
    name: 'JBL Go 4 Ultra-Portable Bluetooth Speaker, Black', model: 'Go 4', manufacturerModelIdentifier: 'JBL Go 4', manufacturerSku: 'JBLGO4BLK', price: 3299, priceStatus: 'research-snapshot', priceResearchDate: '2026-12-20', priceSourceUrl: 'https://in.jbl.com/GO-4.html?cgid=speakers&dwvar_GO-4_color=Black-GLOBAL-Current', priceNote: 'JBL India displayed ₹3,299 in the research snapshot; this is not a guaranteed current price or offer.',
    description: 'Black JBL Go 4 compact Bluetooth speaker with an IP67 rating. Snapshot price and availability may change.',
    specifications: { output: '4.2 W RMS', transducer: '45 mm / 1.75-inch', frequencyResponse: '90 Hz–20 kHz', bluetooth: 'Bluetooth 5.3', battery: 'Up to 7 hours; manufacturer notes Playtime Boost can add up to 2 hours', waterResistance: 'IP67', weight: 'Approx. 190 g' },
    compatibility: { multiSpeaker: 'Manufacturer lists pairing two Go 4 speakers for stereo and Auracast-enabled multi-speaker connection.' }, variants: [{ colour: 'Black', manufacturerSku: 'JBLGO4BLK' }], availabilityStatus: 'Current stock and delivery postcode not verified',
    manufacturerSourceUrls: ['https://in.jbl.com/GO-4.html?cgid=speakers&dwvar_GO-4_color=Black-GLOBAL-Current', 'https://in.jbl.com/on/demandware.static/-/Sites-masterCatalog_Harman/default/dwec5ad861/pdfs/JBL%20Go%204_%20Specsheet_EN.pdf'],
    verificationStatus: { specifications: { status: 'manufacturer-verified', sourceUrl: 'https://in.jbl.com/GO-4.html?cgid=speakers&dwvar_GO-4_color=Black-GLOBAL-Current' }, pricing: { status: 'dated-price-snapshot', date: '2026-12-20', sourceUrl: 'https://in.jbl.com/GO-4.html?cgid=speakers&dwvar_GO-4_color=Black-GLOBAL-Current' }, image: { status: 'existing-image-is-illustrative; exact-model-match-and-reuse-rights-unverified' }, availability: { status: 'not-location-verified' }, warranty: { status: 'India terms not independently verified' } },
    dataStatus: { verified: false, fieldsToVerify: ['current price', 'availability', 'warranty', 'exact-model image and image reuse rights'] }
  },
  'studio-monitor': {
    name: 'LG 24MR400-B 23.8-inch FHD IPS Monitor', model: '24MR400-B', manufacturerModelIdentifier: '24MR400-B.ATRQ', manufacturerSku: '24MR400-B', price: null, priceStatus: 'unverified', priceResearchDate: '2026-12-20',
    description: 'LG 23.8-inch Full HD IPS desktop monitor. Refresh-rate behavior depends on connection; see manufacturer specifications.',
    specifications: { display: '23.8-inch IPS, 1920 × 1080, 16:9', refreshRate: 'Up to 75 Hz via D-Sub (manufacturer note); HDMI max rate not claimed here', brightness: '250 cd/m² typical', responseTime: '1 ms MPRT', connectivity: '1× HDMI 1.4; 1× D-Sub; headphone out', mounting: '100 × 100 mm VESA' },
    compatibility: { videoInputs: 'Source device must provide a compatible HDMI or D-Sub output; refresh rate varies by input.' }, variants: [], availabilityStatus: 'India seller stock and delivery not verified',
    manufacturerSourceUrls: ['https://www.lg.com/in/monitors/fhd-qhd/24mr400-b/', 'https://www.lg.com/in/support/product-support/cs-24MR400-B/'],
    verificationStatus: { specifications: { status: 'manufacturer-verified', sourceUrl: 'https://www.lg.com/in/monitors/fhd-qhd/24mr400-b/' }, pricing: { status: 'India price unverified', date: '2026-12-20' }, image: { status: 'existing-image-is-illustrative; exact-model-match-and-reuse-rights-unverified' }, availability: { status: 'not-location-verified' }, warranty: { status: 'manufacturer support page lists 3 years parts and labour; verify unit/serial terms', sourceUrl: 'https://www.lg.com/in/support/product-support/cs-24MR400-B/' } },
    warranty: { duration: 'LG India support listing: 3 years parts and labour; unit coverage requires checking', sourceUrl: 'https://www.lg.com/in/support/product-support/cs-24MR400-B/' }, dataStatus: { verified: false, fieldsToVerify: ['price', 'availability', 'exact-model image and image reuse rights', 'unit warranty coverage'] }
  },
  'compact-keyboard': {
    name: 'Logitech Pebble Keys 2 K380s Bluetooth Keyboard', model: 'Pebble Keys 2 K380s', manufacturerModelIdentifier: 'Y-R0091', manufacturerSku: null, price: null, priceStatus: 'unverified', priceResearchDate: '2026-12-20',
    description: 'Compact Logitech Bluetooth keyboard with Easy-Switch. Key layouts and OS-adaptive functions may vary by regional variant.',
    specifications: { connection: 'Bluetooth Low Energy', deviceSwitching: 'Easy-Switch for up to 3 paired devices', keyType: 'Scissor keys', dimensions: '279.5 × 124.2 × 16.4 mm', weight: '395 g without batteries; 415 g with batteries', battery: '2× AAA' },
    compatibility: { platforms: 'Logitech lists Windows, macOS, iPadOS, iOS and Android; confirm layout and OS feature support for the local unit.' }, variants: [], availabilityStatus: 'India stock and delivery not verified',
    manufacturerSourceUrls: ['https://support.logi.com/hc/en-au/articles/16170852473751-Specification-Pebble-Keys-2-K380s', 'https://support.logi.com/hc/en-in/articles/16170851777047-Getting-Started-Pebble-Keys-2-K380s'],
    verificationStatus: { specifications: { status: 'manufacturer-documented', sourceUrl: 'https://support.logi.com/hc/en-au/articles/16170852473751-Specification-Pebble-Keys-2-K380s' }, pricing: { status: 'India price unverified', date: '2026-12-20' }, image: { status: 'existing-image-is-illustrative; exact-model-match-and-reuse-rights-unverified' }, availability: { status: 'India availability unverified' }, warranty: { status: 'India terms not verified' } },
    dataStatus: { verified: false, fieldsToVerify: ['regional layout/SKU', 'price', 'availability', 'warranty', 'exact-model image and image reuse rights'] }
  },
  'wireless-mouse': {
    name: 'Logitech Signature M650 Wireless Mouse, Graphite', model: 'Signature M650', manufacturerModelIdentifier: 'M-R0091 B', manufacturerSku: null, price: null, priceStatus: 'unverified', priceResearchDate: '2026-12-20',
    description: 'Graphite Logitech Signature M650 wireless mouse; size and handedness variants are separate products.',
    specifications: { connection: 'Bluetooth Low Energy or Logi Bolt receiver', buttons: '5 buttons plus connectivity button', sensor: '200–4,000 DPI', battery: '1× AA; up to 24 months (manufacturer claim)', wirelessRange: 'Up to 10 m' },
    compatibility: { systems: 'Logitech lists Windows, macOS, Linux, iPadOS, Android and Chromebook support; required connection method varies by device.' }, variants: [{ colour: 'Graphite', size: 'standard' }], availabilityStatus: 'India stock and delivery not verified',
    manufacturerSourceUrls: ['https://gaming.logitech.com/en-in/shop/p/m650-signature-wireless-mouse', 'https://hub.sync.logitech.com/m650/post/specifications---signature-m650-dotbTrB1mkoalg3'],
    verificationStatus: { specifications: { status: 'manufacturer-documented', sourceUrl: 'https://gaming.logitech.com/en-in/shop/p/m650-signature-wireless-mouse' }, pricing: { status: 'India price unverified', date: '2026-12-20' }, image: { status: 'existing-image-is-illustrative; exact-model-match-and-reuse-rights-unverified' }, availability: { status: 'not-location-verified' }, warranty: { status: '2-year limited hardware warranty appears in Logitech business specs; consumer India applicability unverified', sourceUrl: 'https://hub.sync.logitech.com/m650/post/specifications---signature-m650-dotbTrB1mkoalg3' } },
    dataStatus: { verified: false, fieldsToVerify: ['India-specific SKU and warranty', 'price', 'availability', 'exact-model image and image reuse rights'] }
  },
  'action-camera': {
    name: 'GoPro HERO12 Black Action Camera', model: 'HERO12 Black', manufacturerModelIdentifier: 'CHDHX-121', manufacturerSku: null, price: null, priceStatus: 'unverified', priceResearchDate: '2026-12-20',
    description: 'GoPro HERO12 Black action camera. India price, availability, bundle SKU and local warranty terms remain unverified.',
    specifications: { sensor: '1/1.9-inch CMOS, 27.6 MP active pixels', video: 'Up to 5.3K; supported frame rates/aspect ratios vary', stabilization: 'HyperSmooth 6.0', display: '2.27-inch rear touch; 1.4-inch front colour display', waterResistance: '10 m without protective housing', battery: 'Removable 1,720 mAh Enduro battery', connector: 'USB-C' },
    compatibility: { storage: 'microSD rated Class A2 V30 or higher, per manufacturer.' }, variants: [], availabilityStatus: 'India stock and delivery not verified',
    manufacturerSourceUrls: ['https://gopro.com/en/in/shop/cameras/hero12-black/CHDHX-121-master.html'],
    verificationStatus: { specifications: { status: 'manufacturer-verified', sourceUrl: 'https://gopro.com/en/in/shop/cameras/hero12-black/CHDHX-121-master.html' }, pricing: { status: 'India price unverified', date: '2026-12-20' }, image: { status: 'existing-image-is-illustrative; exact-model-match-and-reuse-rights-unverified' }, availability: { status: 'India availability unverified' }, warranty: { status: 'India terms not verified' } },
    dataStatus: { verified: false, fieldsToVerify: ['India bundle/SKU', 'price', 'availability', 'warranty', 'exact-model image and image reuse rights'] }
  },
  'camera-tripod': {
    name: 'Manfrotto Befree Advanced Aluminum Travel Tripod Twist with Ball Head', model: 'Befree Advanced Aluminum Travel Tripod Twist, Ball Head', manufacturerModelIdentifier: 'MKBFRTA4BK-BHUS', manufacturerSku: 'MKBFRTA4BK-BHUS', price: null, priceStatus: 'unverified', priceResearchDate: '2026-12-20',
    description: 'Black/silver Manfrotto travel tripod kit with ball head. India price and local warranty coverage are unverified.',
    specifications: { material: 'Aluminium', weight: '1.49 kg', maximumHeight: '150 cm', closedLength: '40 cm', payload: '9 kg safety payload (manufacturer standard)', head: '494 aluminium centre ball head', plate: '200PL-PRO; RC2 and Arca-Swiss style compatible' },
    compatibility: { cameraMount: 'Quick-release plate supports stated RC2 and Arca-Swiss style interfaces; check camera and plate fit.' }, variants: [{ colour: 'Black/silver', manufacturerSku: 'MKBFRTA4BK-BHUS' }], availabilityStatus: 'India retailer stock not verified',
    manufacturerSourceUrls: ['https://www.manfrotto.com/global-en/befree-advanced-aluminum-travel-tripod-twist-ball-head-mkbfrta4bk-bhus/'],
    verificationStatus: { specifications: { status: 'manufacturer-verified', sourceUrl: 'https://www.manfrotto.com/global-en/befree-advanced-aluminum-travel-tripod-twist-ball-head-mkbfrta4bk-bhus/' }, pricing: { status: 'India price unverified', date: '2026-12-20' }, image: { status: 'existing-image-is-illustrative; exact-model-match-and-reuse-rights-unverified' }, availability: { status: 'India availability unverified' }, warranty: { status: 'manufacturer global warranty described; India applicability and registration terms require confirmation', sourceUrl: 'https://www.manfrotto.com/global-en/befree-advanced-aluminum-travel-tripod-twist-ball-head-mkbfrta4bk-bhus/' } },
    dataStatus: { verified: false, fieldsToVerify: ['India price', 'India availability and warranty', 'exact-model image and image reuse rights'] }
  },
  'camera-microphone': {
    name: 'Shure SM58S Cardioid Dynamic Vocal Microphone', model: 'SM58S', manufacturerModelIdentifier: 'SM58S', manufacturerSku: 'SM58S', price: null, priceStatus: 'unverified', priceResearchDate: '2026-12-20',
    description: 'Shure SM58S wired dynamic vocal microphone with on/off switch; it is a vocal mic, not a USB desktop microphone.',
    specifications: { type: 'Dynamic (moving coil)', polarPattern: 'Cardioid', frequencyResponse: '50 Hz–15 kHz', impedance: '300 Ω actual (150 Ω rated)', connector: '3-pin male XLR', weight: 'Approx. 330 g' },
    compatibility: { connection: 'Requires an XLR microphone input; no USB connection is specified.' }, variants: [{ switch: 'On/off switch' }], availabilityStatus: 'India price, stock and seller delivery not verified',
    manufacturerSourceUrls: ['https://www.shure.com/en-IN/products/microphones/sm58?variant=SM58S', 'https://www.shure.com/en-US/docs/guide/SM58'],
    verificationStatus: { specifications: { status: 'manufacturer-verified-for-SM58S', sourceUrl: 'https://www.shure.com/en-IN/products/microphones/sm58?variant=SM58S' }, pricing: { status: 'India price unverified', date: '2026-12-20' }, image: { status: 'existing-image-is-illustrative; exact-model-match-and-reuse-rights-unverified' }, availability: { status: 'not-location-verified' }, warranty: { status: 'India terms not verified' } },
    dataStatus: { verified: false, fieldsToVerify: ['price', 'availability', 'warranty', 'exact-model image and image reuse rights'] }
  },
  'ring-light': {
    name: 'Godox LR150 LED Ring Light', model: 'LR150', manufacturerModelIdentifier: 'LR150', manufacturerSku: null, price: null, priceStatus: 'unverified', priceResearchDate: '2026-12-20',
    description: 'Godox LR150 bi-colour LED ring light. Colour variant and package contents of the local unit require verification.',
    specifications: { power: 'Approx. 38 W', colourTemperature: '3000–6000 K', brightness: '1–100% dimming', illuminance: '1,400 lux at 0.5 m (manufacturer specification)', cri: '>90', tlci: '>90', usbOutput: '5 V / 2 A', dimensions: '455 × 555 × 45 mm' },
    compatibility: { power: '24 V / 2 A DC power supply; confirm the supplied adapter and local mains requirements.' }, variants: [], availabilityStatus: 'India price and stock not verified',
    manufacturerSourceUrls: ['https://godox.com/product-d/LR120-LR150.html', 'https://godox.com/static/upload/file/20230318/1679107108600057.pdf'],
    verificationStatus: { specifications: { status: 'manufacturer-documented', sourceUrl: 'https://godox.com/static/upload/file/20230318/1679107108600057.pdf' }, pricing: { status: 'India price unverified', date: '2026-12-20' }, image: { status: 'existing-image-is-illustrative; exact-model-match-and-reuse-rights-unverified' }, availability: { status: 'India availability unverified' }, warranty: { status: 'India terms not verified' } },
    dataStatus: { verified: false, fieldsToVerify: ['local colour/SKU and package', 'price', 'availability', 'warranty', 'exact-model image and image reuse rights'] }
  },
  'studio-light-kit': {
    name: 'Godox SL60IIBi Bi-Colour LED Video Light (kit contents unverified)', model: 'SL60IIBi', manufacturerModelIdentifier: 'SL60IIBi', manufacturerSku: null, price: null, priceStatus: 'unverified', priceResearchDate: '2026-12-20',
    description: 'Godox SL60IIBi continuous studio LED light; the existing record says light kit, but multi-light/package contents are not verified.',
    subcategory: 'Studio lighting',
    specifications: { power: 'Max. 75 W', colourTemperature: '2800–6500 K', cri: '≥96', tlci: '≥97', brightness: '0–100% dimming', effects: '11 FX effects', control: 'On-body; Bluetooth app; 2.4 GHz remote (remote may be separate)', weight: 'Approx. 1.5 kg' },
    compatibility: { mount: 'Bowens mount; check accessory compatibility and package contents.' }, variants: [], availabilityStatus: 'India price, stock and kit configuration not verified',
    manufacturerSourceUrls: ['https://www.godox.com/Downloads/Godox_Continuous_Lighting_Catalogue_EN.pdf', 'https://www.godox.com/user-guides-continuous-light_3/'],
    verificationStatus: { specifications: { status: 'manufacturer-verified-for-single-light-model', sourceUrl: 'https://www.godox.com/Downloads/Godox_Continuous_Lighting_Catalogue_EN.pdf' }, pricing: { status: 'India price unverified', date: '2026-12-20' }, image: { status: 'existing-image-is-illustrative; exact-model-match-and-reuse-rights-unverified' }, availability: { status: 'India availability unverified' }, warranty: { status: 'India terms not verified' } },
    dataStatus: { verified: false, fieldsToVerify: ['kit contents/SKU', 'price', 'availability', 'warranty', 'exact-model image and image reuse rights'] }
  },
  'laptop-stand': {
    name: 'Portronics My Buddy K Portable Laptop Stand, Grey', model: 'My Buddy K', manufacturerModelIdentifier: 'My Buddy K', manufacturerSku: 'POR 421', price: 475, priceStatus: 'research-snapshot', priceResearchDate: '2026-12-20', priceSourceUrl: 'https://www.portronics.com/products/my-buddy-k', priceNote: 'Portronics displayed ₹475 in the research snapshot with “Coming Soon” stock messaging; not a guaranteed current or purchasable price.',
    description: 'Grey foldable aluminium-alloy laptop stand with six angle positions; seller page showed Coming Soon.',
    specifications: { material: 'Aluminium alloy and silicone', adjustment: 'Six angle positions', weight: '260 g', panelSize: '240 × 165 mm', support: 'Seller page lists laptops up to 17 inches; older manual differs, confirm the unit' },
    compatibility: { deviceSize: 'Portronics product page lists laptops up to 17 inches; current variant and seller listing should be checked.' }, variants: [{ colour: 'Grey', manufacturerSku: 'POR 421' }], availabilityStatus: 'Portronics page snapshot showed Coming Soon; current stock not verified',
    manufacturerSourceUrls: ['https://www.portronics.com/products/my-buddy-k', 'https://www.portronics.com/cdn/shop/files/My_Buddy_K_Manual.pdf?v=13741849406046870729'],
    verificationStatus: { specifications: { status: 'manufacturer-documented; manual/page size statements differ', sourceUrl: 'https://www.portronics.com/products/my-buddy-k' }, pricing: { status: 'dated-price-snapshot; listing showed Coming Soon', date: '2026-12-20', sourceUrl: 'https://www.portronics.com/products/my-buddy-k' }, image: { status: 'existing-image-is-illustrative; exact-model-match-and-reuse-rights-unverified' }, availability: { status: 'manufacturer page snapshot showed Coming Soon' }, warranty: { status: 'manufacturer page says 12 months; unit terms not independently verified', sourceUrl: 'https://www.portronics.com/products/my-buddy-k' } },
    dataStatus: { verified: false, fieldsToVerify: ['compatibility difference across manual/page', 'current price', 'current availability', 'unit warranty', 'exact-model image and image reuse rights'] }
  },
  'portable-power-bank': {
    name: 'Anker 323 Power Bank (PowerCore PIQ), 10,000 mAh', model: '323 Power Bank (PowerCore PIQ)', manufacturerModelIdentifier: 'A1334', manufacturerSku: 'A1334', price: null, priceStatus: 'unverified', priceResearchDate: '2026-12-20',
    description: 'Anker 323 10,000 mAh power bank with USB-A and USB-C ports; exact India package and warranty are unverified.',
    specifications: { capacity: '10,000 mAh / 37 Wh cell capacity', ports: '1× USB-C; 1× USB-A', input: 'USB-C, 5 V / 2.4 A', output: 'USB-A and USB-C, 5 V / 2.4 A; shared total output stated by manufacturer', simultaneousCharge: 'Charging and recharging simultaneously not supported' },
    compatibility: { devices: 'Manufacturer describes use with phones/tablets and low-power accessories; required cable/charging protocol varies by device.' }, variants: [], availabilityStatus: 'India price, stock and delivery not verified',
    manufacturerSourceUrls: ['https://service.anker.com/product-description/a085g00000GiyKFAAZ/anker-323-power-bank-powercore-piq%3Fref%3DHome_Page', 'https://service.anker.com/product-description/Anker-323-Power-Bank-PowerCore-PIQ-User-Guide-A1334'],
    verificationStatus: { specifications: { status: 'manufacturer-documented', sourceUrl: 'https://service.anker.com/product-description/a085g00000GiyKFAAZ/anker-323-power-bank-powercore-piq%3Fref%3DHome_Page' }, pricing: { status: 'India price unverified', date: '2026-12-20' }, image: { status: 'existing-image-is-illustrative; exact-model-match-and-reuse-rights-unverified' }, availability: { status: 'India availability unverified' }, warranty: { status: 'India terms not verified' } },
    dataStatus: { verified: false, fieldsToVerify: ['India package and SKU', 'price', 'availability', 'warranty', 'exact-model image and image reuse rights'] }
  },
  'usb-charger': {
    name: 'Anker Nano Charger (20W), USB-C', model: 'Nano Charger (20W)', manufacturerModelIdentifier: 'A2637', manufacturerSku: 'A2637', price: null, priceStatus: 'unverified', priceResearchDate: '2026-12-20',
    description: 'Anker single-port 20 W USB-C wall charger. India plug variant and current local availability require confirmation.',
    specifications: { output: '20 W maximum', port: '1× USB-C', outputProfiles: '5 V / 3 A; 9 V / 2.22 A', dimensions: 'Approx. 1.16 × 1.16 × 1.18 inches' },
    compatibility: { charging: 'USB-C Power Delivery-compatible devices; charging rate depends on device, cable and supported protocol. Cable not confirmed as included.' }, variants: [], availabilityStatus: 'India plug variant, stock and delivery not verified',
    manufacturerSourceUrls: ['https://www.anker.com/products/a2637-nano-20w-charger'],
    verificationStatus: { specifications: { status: 'manufacturer-documented', sourceUrl: 'https://www.anker.com/products/a2637-nano-20w-charger' }, pricing: { status: 'India price unverified', date: '2026-12-20' }, image: { status: 'existing-image-is-illustrative; exact-model-match-and-reuse-rights-unverified' }, availability: { status: 'India plug variant and stock not verified' }, warranty: { status: 'India terms not verified' } },
    dataStatus: { verified: false, fieldsToVerify: ['India plug/SKU', 'price', 'availability', 'warranty', 'exact-model image and image reuse rights'] }
  },
  'wireless-microphone': {
    name: 'RØDE Wireless ME Compact Wireless Microphone System', model: 'Wireless ME', manufacturerModelIdentifier: 'Wireless ME', manufacturerSku: 'WIME', price: null, priceStatus: 'unverified', priceResearchDate: '2026-12-20',
    description: 'RØDE Wireless ME compact wireless microphone system. Included cables and regional warranty should be confirmed for the local unit.',
    specifications: { acousticPrinciple: 'Pre-polarised pressure transducer', polarPattern: 'Omnidirectional', frequencyRange: '20 Hz–20 kHz', dynamicRange: '100 dB', output: '3.5 mm TRS and USB-C', digitalAudio: '24-bit / 48 kHz', operatingTime: 'Up to 7 hours', transmissionRange: '>100 m line of sight (manufacturer specification)' },
    compatibility: { systems: 'Manufacturer lists macOS 10.15+, Windows 10+, iOS 14+ and Android 11+; connection and included cable requirements vary by device.' }, variants: [], availabilityStatus: 'India stock, delivery and local package not verified',
    manufacturerSourceUrls: ['https://rode.com/en-us/products/wireless-me?variant_sku=WIME', 'https://edge.rode.com/pdf/products/1387/WirelessME_ds_V14.pdf'],
    verificationStatus: { specifications: { status: 'manufacturer-verified', sourceUrl: 'https://rode.com/en-us/products/wirelessme?variant_sku=WIME' }, pricing: { status: 'India price unverified', date: '2026-12-20' }, image: { status: 'existing-image-is-illustrative; exact-model-match-and-reuse-rights-unverified' }, availability: { status: 'India availability unverified' }, warranty: { status: 'global wireless product policy mentions 5 years; India eligibility/process not verified', sourceUrl: 'https://rode.com/en-us/products/wirelessme?variant_sku=WIME' } },
    dataStatus: { verified: false, fieldsToVerify: ['India-specific SKU/package', 'India price and availability', 'local warranty applicability', 'exact-model image and image reuse rights'] }
  }
};

export const researchedProductIds = Object.keys(researchedProductUpdates);
export const products = baseProducts.map(product => ({
  ...product,
  priceResearchDate: '2026-12-20',
  verificationStatus: {
    specifications: { status: 'unverified' },
    pricing: { status: 'unverified', date: '2026-12-20' },
    image: { status: 'existing-image-is-illustrative-or-unverified; exact-model-match-and-reuse-rights-unverified' },
    availability: { status: 'unverified' },
    warranty: { status: 'not verified' }
  },
  ...(researchedProductUpdates[product.id] || {}),
  // Keep the existing catalogue price when a research update has no price.
  // This never creates a value for products whose base record is also missing one.
  price: Number.isFinite(researchedProductUpdates[product.id]?.price)
    ? researchedProductUpdates[product.id].price
    : product.price
}));

export const productCategories = Object.entries(categoryLabels).map(([value, label]) => ({ value, label }));
