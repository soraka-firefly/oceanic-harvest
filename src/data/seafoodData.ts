export type PageRoute =
  | { name: 'home' }
  | { name: 'products' }
  | { name: 'product-detail'; slug: ProductSlug }
  | { name: 'cold-chain' }
  | { name: 'certifications' }
  | { name: 'sustainability' }
  | { name: 'contact'; productInterest?: string };

export type ProductSlug =
  | 'vannamei-pd'
  | 'black-tiger-hoso'
  | 'pangasius-well-trimmed'
  | 'value-added-nobashi';

export type ProductCategory = 'vannamei' | 'black-tiger' | 'pangasius' | 'value-added';

export interface PackagingSpecCard {
  label: string;
  value: string;
  description: string;
}

export interface ProductSpecRow {
  form: string;
  sizes: string;
  glazing: string;
  treatment: string;
  shelfLife: string;
}

export interface ProductDetail {
  slug: ProductSlug;
  category: ProductCategory;
  categoryLabel: string;
  sku: string;
  scientificLine: string;
  name: string;
  shortTitle: string;
  catalogTitle: string;
  catalogSubtitle: string;
  homeCardSubtitle: string;
  heroDescription: string;
  image: string;
  imageAlt: string;
  homeSpecs: {
    sizeLabel: string;
    glazingLabel: string;
    freezingLabel: string;
  };
  detailMetrics: {
    sizeTitle: string;
    sizeValue: string;
    glazingTitle: string;
    glazingValue: string;
    freezingTitle: string;
    freezingValue: string;
  };
  certifications: string[];
  pdfFilename: string;
  packagingSpecs: PackagingSpecCard[];
  specRows?: ProductSpecRow[];
  rfqCategoryOption: string;
}

export interface CatalogTableRow {
  sku: string;
  slug: ProductSlug;
  category: ProductCategory;
  name: string;
  sizes: string;
  glazing: string;
  freezing: string;
  packaging: string;
  certifications: string;
}

export interface TraceabilityLot {
  lotCode: string;
  status: string;
  statusType: 'success' | 'warning';
  farmZone: string;
  freezingDate: string;
  coreTemp: string;
  destinationPort: string;
  productName: string;
  containerNo: string;
  antibioticTest: string;
}

export interface CertificationItem {
  code: string;
  validity: string;
  title: string;
  description: string;
  certNumber: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
  caption: string;
  specs: string;
  productSlug?: ProductSlug;
  rfqCategoryOption?: string;
}

export const IMAGES = {
  hero: '/assets/aistudio/Blue_crab_599af46f.jpg',
  vannamei: '/src/assets/images/product_vannamei_pd_1796588993608.jpg',
  blackTiger: '/src/assets/images/product_black_tiger_1796588995670.jpg',
  pangasius: '/src/assets/images/product_pangasius_fillet_1796588994936.jpg',
  valueAdded: '/src/assets/images/product_value_added_1796588995268.jpg',
  coldChainFacility: '/src/assets/images/cold_chain_facility_1796588996928.jpg',
  exportStrategyMap: '/src/assets/images/export_strategy_map_1796699706327.jpg',
  sustainabilityFarm:
    'https://lh3.googleusercontent.com/aida/ALJJyrBCw8fQcWfyXi1yf0urZQdwQXBuuR3petv6eviIj_7XxCvAuO2IuPr7Q8dDm4Ou1WhmvfWj3qUBSLSW62dBVpkLEux4eCXDXt4DD475054Nc7_lPUl7wESyPgLziIZZ5OJ0tIxCuuSRe9LPMrqpSXpjxBLk2P5WWODMJFT2b8mUFPUNmwb1jumfzC_CzWYJCI_qX-dr7O3HjVhYg6GanhNlCqLOBT0ntPWRwM9YmujN7i4HBhYbd0yGiJJxCgucYJzns8076o8',
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'hero',
    src: IMAGES.hero,
    alt: 'Ghẹ xanh tươi sống tung bọt nước trong trẻo — Oceanic Harvest Global',
    title: 'Thủy hải sản tươi sống xuất khẩu toàn cầu',
    category: 'Ảnh bìa trang chủ · Oceanic Harvest',
    caption:
      'Nguồn nguyên liệu thủy hải sản tươi sạch chuẩn xuất khẩu từ vùng biển và vùng nuôi ĐBSCL, xử lý khép kín theo tiêu chuẩn BRCGS và ASC.',
    specs: 'Mã nhà máy EU: DL 486 · Cấp đông -40°C · Bảo quản -18°C',
  },
  {
    id: 'vannamei-pd',
    src: IMAGES.vannamei,
    alt: 'Tôm thẻ chân trắng bóc vỏ rút chỉ (PD/PDTO) cấp đông IQF trên đá vụn',
    title: 'Tôm thẻ chân trắng bóc vỏ (PD / PDTO)',
    category: 'Tôm thẻ chân trắng · OHG-VAN-PD',
    caption:
      'Bóc vỏ rút chỉ lưng thủ công tỉ mỉ, lớp mạ băng bảo vệ đồng đều 10% – 20%, độ giòn ngọt tự nhiên, đáp ứng Non-STPP chuẩn EU.',
    specs: 'Cỡ 16/20 – 41/50 con/lb · IQF -40°C · 2.250 thùng / 40ft HC',
    productSlug: 'vannamei-pd',
    rfqCategoryOption: 'Tôm thẻ chân trắng (Vannamei)',
  },
  {
    id: 'black-tiger-hoso',
    src: IMAGES.blackTiger,
    alt: 'Tôm sú sinh thái nguyên con (HOSO) vân sọc tự nhiên trên đá lạnh',
    title: 'Tôm sú nguyên con (HOSO / HLSO)',
    category: 'Tôm sú sinh thái · OHG-BT-HOSO',
    caption:
      'Nuôi quảng canh dưới tán rừng ngập mặn Cà Mau đạt chuẩn ASC Mangrove, vỏ bóng vân sọc đậm sắc nét dành cho thị trường Nhật Bản và EU.',
    specs: 'Cỡ 8/12 · 13/15 · 16/20 con/lb · Block / Semi-IQF · 2.000 thùng / 40ft HC',
    productSlug: 'black-tiger-hoso',
    rfqCategoryOption: 'Tôm sú (Black Tiger)',
  },
  {
    id: 'pangasius-well-trimmed',
    src: IMAGES.pangasius,
    alt: 'Phi lê cá tra trắng Well-trimmed lạng sạch trên đá tinh khiết',
    title: 'Phi lê cá tra trắng (Well-trimmed)',
    category: 'Cá tra phi lê · OHG-PANG-WT',
    caption:
      'Thịt trắng tự nhiên, lạng sạch hoàn toàn da, xương, mỡ bụng và thịt đỏ, đạt chuẩn ASC, BAP 4-Star và Halal quốc tế.',
    specs: '120–170g · 170–220g/miếng · Mạ băng 10% – 20% · 2.400 thùng / 40ft HC',
    productSlug: 'pangasius-well-trimmed',
    rfqCategoryOption: 'Cá tra phi lê (Pangasius)',
  },
  {
    id: 'value-added-nobashi',
    src: IMAGES.valueAdded,
    alt: 'Tôm duỗi thẳng Nobashi và tôm tẩm bột Panko xuất khẩu OEM',
    title: 'Tôm Nobashi & Tôm tẩm bột Panko',
    category: 'Sản phẩm giá trị gia tăng · OHG-VAT-NOB',
    caption:
      'Dòng sản phẩm chế biến sẵn Ready-to-cook cho chuỗi siêu thị Nhật Bản và Châu Âu, đóng khay bán lẻ theo nhãn hiệu riêng (OEM).',
    specs: 'Cỡ 21/25 · 14–16 cm · Mạ băng 0% – 5% · Khay 20 con IQF',
    productSlug: 'value-added-nobashi',
    rfqCategoryOption: 'Sản phẩm giá trị gia tăng (VAT)',
  },
  {
    id: 'cold-chain-facility',
    src: IMAGES.coldChainFacility,
    alt: 'Dây chuyền chế biến tự động và băng chuyền cấp đông IQF tại nhà máy Cần Thơ',
    title: 'Nhà máy chế biến tự động hóa KCN Trà Nóc, Cần Thơ',
    category: 'Phóng sự thực tế · BRCGS Grade AA+',
    caption:
      '4 dây chuyền cấp đông băng chuyền IQF công suất 60 tấn/ngày và kho lạnh 4.500 tấn vận hành khép kín theo tiêu chuẩn vệ sinh thực phẩm quốc tế.',
    specs: 'Xử lý trong 4 giờ · Cấp đông tâm -18°C · Truy xuất mã QR 100%',
  },
  {
    id: 'export-strategy-map',
    src: IMAGES.exportStrategyMap,
    alt: 'Bản đồ hàng hải 3D thể hiện tầm nhìn chiến lược kết nối xuất khẩu thủy hải sản từ Việt Nam ra toàn cầu',
    title: 'Mạng lưới Hàng hải & Tầm nhìn Xuất khẩu Toàn cầu',
    category: 'Chiến lược toàn cầu · 38+ Quốc gia',
    caption:
      'Từ trung tâm vùng nguyên liệu Đồng bằng sông Cửu Long, các tuyến container lạnh chuyên dụng kết nối trực tiếp tới hệ thống cảng nước sâu tại EU, Bắc Mỹ, Nhật Bản, Hàn Quốc và Úc.',
    specs: '18.500 tấn/năm · 4 Tuyến biển trọng điểm · Container lạnh -18°C IoT',
  },
];

export const PRODUCTS: ProductDetail[] = [
  {
    slug: 'vannamei-pd',
    category: 'vannamei',
    categoryLabel: 'Tôm thẻ chân trắng',
    sku: 'OHG-VAN-PD',
    scientificLine: 'MÃ SKU: OHG-VAN-PD · LITOPENAEUS VANNAMEI',
    name: 'Tôm thẻ chân trắng bóc vỏ (PD / PDTO)',
    shortTitle: 'Tôm thẻ chân trắng (PD/PDTO)',
    catalogTitle: 'Tôm thẻ chân trắng',
    catalogSubtitle: 'HOSO, HLSO, PD, PDTO, PTO · Cỡ 16/20 đến 61/70',
    homeCardSubtitle: 'Litopenaeus vannamei · Đạt chuẩn EU & US',
    heroDescription:
      'Tôm thẻ chân trắng nuôi tại Sóc Trăng và Bạc Liêu, bóc vỏ rút chỉ lưng thủ công tỉ mỉ, cấp đông rời IQF siêu tốc -40°C đảm bảo độ giòn ngọt và trọng lượng tịnh chính xác.',
    image: IMAGES.vannamei,
    imageAlt: 'Tôm thẻ chân trắng PD IQF',
    homeSpecs: {
      sizeLabel: '21/25 · 26/30',
      glazingLabel: '10% – 20%',
      freezingLabel: 'IQF',
    },
    detailMetrics: {
      sizeTitle: 'Kích cỡ (con/lb)',
      sizeValue: '16/20 – 41/50',
      glazingTitle: 'Tỷ lệ mạ băng',
      glazingValue: '10% / 15% / 20%',
      freezingTitle: 'Cấp đông & Bảo quản',
      freezingValue: 'IQF · -18°C',
    },
    certifications: ['ASC Certified', 'BAP 4-Star', 'BRCGS AA+', 'FDA Registered'],
    pdfFilename: 'OHG-VAN-PD_SpecSheet_2026.pdf',
    packagingSpecs: [
      {
        label: 'Bao bì cấp 1 (Inner Pack)',
        value: '1kg x 10 túi PE',
        description: 'Túi rider bag có khóa kéo hoặc túi PA/PE hút chân không theo nhãn OEM.',
      },
      {
        label: 'Kích thước thùng carton',
        value: '395 x 265 x 210 mm',
        description: 'Carton 5 lớp phủ màng chống thấm ẩm, đai nẹp PP 2 chiều.',
      },
      {
        label: 'Trọng lượng thùng',
        value: '10.0 kg NW / 10.8 kg GW',
        description: 'In mã vạch EAN-13 và QR truy xuất nguồn gốc trên 2 mặt thùng.',
      },
      {
        label: 'Sức chứa Container lạnh',
        value: '2.250 thùng / 40ft HC',
        description: 'Tương đương 22.5 tấn tịnh (hoặc 1.050 thùng / 20ft Reefer).',
      },
    ],
    specRows: [
      {
        form: 'PD (Bóc vỏ, rút chỉ, bỏ đuôi)',
        sizes: '16/20 · 21/25 · 26/30 · 31/40',
        glazing: '10% / 15% / 20%',
        treatment: 'Non-STPP (EU) hoặc EU-approved',
        shelfLife: '24 tháng',
      },
      {
        form: 'PDTO (Bóc vỏ, rút chỉ, còn đuôi)',
        sizes: '16/20 · 21/25 · 26/30',
        glazing: '10% / 15%',
        treatment: 'Non-STPP / Tự nhiên',
        shelfLife: '24 tháng',
      },
    ],
    rfqCategoryOption: 'Tôm thẻ chân trắng (Vannamei)',
  },
  {
    slug: 'black-tiger-hoso',
    category: 'black-tiger',
    categoryLabel: 'Tôm sú',
    sku: 'OHG-BT-HOSO',
    scientificLine: 'MÃ SKU: OHG-BT-HOSO · PENAEUS MONODON',
    name: 'Tôm sú nguyên con (HOSO / HLSO)',
    shortTitle: 'Tôm sú nguyên con (HOSO)',
    catalogTitle: 'Tôm sú sinh thái',
    catalogSubtitle: 'HOSO, HLSO, Easy Peel · Cỡ 8/12 đến 26/30',
    homeCardSubtitle: 'Penaeus monodon · Vùng nuôi sinh thái ASC',
    heroDescription:
      'Tôm sú sinh thái nuôi quảng canh dưới tán rừng ngập mặn Cà Mau, giữ nguyên đầu vỏ với vân sọc tự nhiên đậm nét, chuyên xuất khẩu thị trường Nhật Bản và Châu Âu.',
    image: IMAGES.blackTiger,
    imageAlt: 'Tôm sú nguyên con HOSO',
    homeSpecs: {
      sizeLabel: '16/20 · 21/25',
      glazingLabel: '15% – 20%',
      freezingLabel: 'Block / IQF',
    },
    detailMetrics: {
      sizeTitle: 'Kích cỡ (con/lb)',
      sizeValue: '8/12 · 13/15 · 16/20',
      glazingTitle: 'Tỷ lệ mạ băng',
      glazingValue: '15% / 20%',
      freezingTitle: 'Cấp đông & Bảo quản',
      freezingValue: 'Block / Semi-IQF',
    },
    certifications: ['ASC Mangrove', 'BRCGS AA+', 'EU DL 486'],
    pdfFilename: 'OHG-BT-HOSO_SpecSheet_2026.pdf',
    packagingSpecs: [
      {
        label: 'Bao bì cấp 1 (Inner Box)',
        value: '1.8kg x 6 hộp Duplex',
        description: 'Xếp hàng thẳng đều trong hộp giấy tráng PE chống thấm nước.',
      },
      {
        label: 'Kích thước thùng carton',
        value: '420 x 285 x 225 mm',
        description: 'Carton 5 lớp chịu lực cao khi xếp chồng 9 tầng trong kho lạnh.',
      },
      {
        label: 'Trọng lượng thùng',
        value: '10.8 kg NW / 11.7 kg GW',
        description: 'Ghi rõ cỡ tôm, ngày sản xuất, hạn dùng và mã ao nuôi ASC.',
      },
      {
        label: 'Sức chứa Container lạnh',
        value: '2.000 thùng / 40ft HC',
        description: 'Tương đương 21.6 tấn tịnh (hoặc 950 thùng / 20ft Reefer).',
      },
    ],
    rfqCategoryOption: 'Tôm sú (Black Tiger)',
  },
  {
    slug: 'pangasius-well-trimmed',
    category: 'pangasius',
    categoryLabel: 'Cá tra',
    sku: 'OHG-PANG-WT',
    scientificLine: 'MÃ SKU: OHG-PANG-WT · PANGASIANODON HYPOPHTHALMUS',
    name: 'Phi lê cá tra trắng (Well-trimmed)',
    shortTitle: 'Phi lê cá tra trắng (Well-trimmed)',
    catalogTitle: 'Cá tra phi lê',
    catalogSubtitle: 'Well-trimmed, Untrimmed, Steak · 120g – 300g+',
    homeCardSubtitle: 'Pangasianodon hypophthalmus · BAP 4-Star',
    heroDescription:
      'Phi lê cá tra thịt trắng tự nhiên, lạng sạch mỡ bụng, da và thịt đỏ (Well-trimmed), không xương, không hóa chất giữ nước theo chuẩn EU và Hoa Kỳ.',
    image: IMAGES.pangasius,
    imageAlt: 'Phi lê cá tra trắng Well-trimmed',
    homeSpecs: {
      sizeLabel: '170 – 220g',
      glazingLabel: '10% – 15%',
      freezingLabel: 'IQF / Block',
    },
    detailMetrics: {
      sizeTitle: 'Trọng lượng (g/miếng)',
      sizeValue: '120-170 · 170-220g',
      glazingTitle: 'Tỷ lệ mạ băng',
      glazingValue: '10% / 15% / 20%',
      freezingTitle: 'Cấp đông & Bảo quản',
      freezingValue: 'IQF · -18°C',
    },
    certifications: ['ASC & BAP 4-Star', 'Halal Certified', 'EU Regulation'],
    pdfFilename: 'OHG-PANG-WT_SpecSheet_2026.pdf',
    packagingSpecs: [
      {
        label: 'Bao bì cấp 1 (Inner Pack)',
        value: '5kg Bulk / 1kg x 10',
        description: 'Tùy chọn đóng xá túi PE lót thùng hoặc đóng túi bán lẻ 1kg hút chân không.',
      },
      {
        label: 'Kích thước thùng carton',
        value: '380 x 255 x 190 mm',
        description: 'Carton 5 lớp chịu ẩm cao, niêm phong băng keo chịu lạnh -25°C.',
      },
      {
        label: 'Trọng lượng thùng',
        value: '10.0 kg NW / 10.7 kg GW',
        description: 'Hoặc quy cách 5.0 kg NW / thùng dành cho kênh phân phối Horeca.',
      },
      {
        label: 'Sức chứa Container lạnh',
        value: '2.400 thùng / 40ft HC',
        description: 'Tương đương 24.0 tấn tịnh (hoặc 1.150 thùng / 20ft Reefer).',
      },
    ],
    rfqCategoryOption: 'Cá tra phi lê (Pangasius)',
  },
  {
    slug: 'value-added-nobashi',
    category: 'value-added',
    categoryLabel: 'Sản phẩm giá trị gia tăng',
    sku: 'OHG-VAT-NOB',
    scientificLine: 'MÃ SKU: OHG-VAT-NOB · VALUE-ADDED SEAFOOD',
    name: 'Tôm Nobashi & Tôm tẩm bột Panko',
    shortTitle: 'Sản phẩm giá trị gia tăng (Nobashi & Tẩm bột)',
    catalogTitle: 'Giá trị gia tăng (VAT)',
    catalogSubtitle: 'Nobashi, Tôm tẩm bột Panko, Xiên que tẩm gia vị',
    homeCardSubtitle: 'Đóng gói bán lẻ OEM cho siêu thị Nhật & EU',
    heroDescription:
      'Dòng sản phẩm chế biến sẵn (Ready-to-cook) bao gồm tôm duỗi thẳng Nobashi, tôm tẩm bột xù Nhật Bản và tôm xiên que tẩm gia vị, đóng khay bán lẻ theo thương hiệu riêng (OEM).',
    image: IMAGES.valueAdded,
    imageAlt: 'Tôm Nobashi và tôm tẩm bột Panko',
    homeSpecs: {
      sizeLabel: '21/25 · 26/30',
      glazingLabel: '0% – 5%',
      freezingLabel: 'IQF / Khay MAP',
    },
    detailMetrics: {
      sizeTitle: 'Kích cỡ / Chiều dài',
      sizeValue: '21/25 · 14–16 cm',
      glazingTitle: 'Tỷ lệ mạ băng',
      glazingValue: '0% – 5%',
      freezingTitle: 'Cấp đông & Bảo quản',
      freezingValue: 'IQF Khay · -18°C',
    },
    certifications: ['BRCGS AA+', 'OEM / Private Label', 'Japan & EU Ready'],
    pdfFilename: 'OHG-VAT-NOB_SpecSheet_2026.pdf',
    packagingSpecs: [
      {
        label: 'Bao bì cấp 1 (Retail Tray)',
        value: '20 con/khay x 20 khay',
        description: 'Khay nhựa PP thực phẩm bọc màng co hoặc hộp giấy in màu OEM.',
      },
      {
        label: 'Kích thước thùng carton',
        value: '450 x 310 x 240 mm',
        description: 'Carton 5 lớp có vách ngăn bảo vệ lớp bột chiên không bị vỡ vụn.',
      },
      {
        label: 'Trọng lượng thùng',
        value: '6.0 kg NW / 6.9 kg GW',
        description: 'Ghi rõ thành phần dị ứng (tôm, bột mì) theo chuẩn ghi nhãn EU/JP.',
      },
      {
        label: 'Sức chứa Container lạnh',
        value: '1.850 thùng / 40ft HC',
        description: 'Tương đương 11.1 tấn tịnh cho dòng đóng khay thể tích lớn.',
      },
    ],
    rfqCategoryOption: 'Sản phẩm giá trị gia tăng (VAT)',
  },
];

export const CATALOG_TABLE_ROWS: CatalogTableRow[] = [
  {
    sku: 'OHG-VAN-PD',
    slug: 'vannamei-pd',
    category: 'vannamei',
    name: 'Tôm thẻ bóc vỏ rút chỉ (PD)',
    sizes: '21/25 · 26/30 · 31/40',
    glazing: '10% / 15% / 20%',
    freezing: 'IQF',
    packaging: '1kg x 10 túi / thùng',
    certifications: 'ASC · BAP · BRC',
  },
  {
    sku: 'OHG-VAN-HOSO',
    slug: 'vannamei-pd',
    category: 'vannamei',
    name: 'Tôm thẻ nguyên con (HOSO)',
    sizes: '30/40 · 40/50 · 50/60',
    glazing: '10% – 20%',
    freezing: 'Semi-IQF / Block',
    packaging: '2kg x 6 hộp / thùng',
    certifications: 'BAP · HACCP · FDA',
  },
  {
    sku: 'OHG-BT-HOSO',
    slug: 'black-tiger-hoso',
    category: 'black-tiger',
    name: 'Tôm sú nguyên con (HOSO)',
    sizes: '8/12 · 13/15 · 16/20',
    glazing: '15% / 20%',
    freezing: 'Block / Semi-IQF',
    packaging: '1.8kg x 6 hộp / thùng',
    certifications: 'ASC · BRC',
  },
  {
    sku: 'OHG-PANG-WT',
    slug: 'pangasius-well-trimmed',
    category: 'pangasius',
    name: 'Phi lê cá tra trắng (Well-trimmed)',
    sizes: '120-170g · 170-220g',
    glazing: '10% / 15% / 20%',
    freezing: 'IQF / Interleaved',
    packaging: '5kg bulk / 1kg x 10',
    certifications: 'ASC · BAP 4-Star',
  },
  {
    sku: 'OHG-VAT-NOB',
    slug: 'value-added-nobashi',
    category: 'value-added',
    name: 'Tôm Nobashi duỗi thẳng',
    sizes: '21/25 · 26/30 (14–16cm)',
    glazing: '0% – 5%',
    freezing: 'IQF khay 20 con',
    packaging: '20 khay / thùng carton',
    certifications: 'BRC · HACCP',
  },
];

export const TRACEABILITY_LOTS: Record<string, TraceabilityLot> = {
  'OHG-2026-VN0486': {
    lotCode: 'OHG-2026-VN0486',
    status: 'Đạt chuẩn xuất khẩu EU',
    statusType: 'success',
    farmZone: 'Sóc Trăng · Ao #ST-14',
    freezingDate: '18/11/2026',
    coreTemp: '-18.4°C',
    destinationPort: 'Rotterdam (NL)',
    productName: 'Tôm thẻ bóc vỏ rút chỉ (PD) · 21/25',
    containerNo: 'MSKU 904821-4 (40ft Reefer)',
    antibioticTest: 'Âm tính 100% (LC-MS/MS Eurofins)',
  },
  'OHG-2026-CM0219': {
    lotCode: 'OHG-2026-CM0219',
    status: 'Đạt chuẩn Nhật Bản MHLW',
    statusType: 'success',
    farmZone: 'Cà Mau · Rừng ngập mặn #CM-08',
    freezingDate: '24/11/2026',
    coreTemp: '-19.1°C',
    destinationPort: 'Osaka (JP)',
    productName: 'Tôm sú nguyên con (HOSO) · 13/15',
    containerNo: 'ONEU 441209-7 (40ft Reefer)',
    antibioticTest: 'Âm tính 100% (PCR & Kháng sinh)',
  },
  'OHG-2026-CT0834': {
    lotCode: 'OHG-2026-CT0834',
    status: 'Đạt chuẩn FDA / US SIMP',
    statusType: 'success',
    farmZone: 'Đồng Tháp · Vùng nuôi #ĐT-22',
    freezingDate: '01/12/2026',
    coreTemp: '-18.6°C',
    destinationPort: 'Los Angeles (US)',
    productName: 'Phi lê cá tra trắng Well-trimmed · 170-220g',
    containerNo: 'HLXU 773190-2 (40ft HC Reefer)',
    antibioticTest: 'Đạt chuẩn FSIS / FDA Không dư lượng',
  },
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    code: 'ASC',
    validity: 'Hiệu lực: 12/2027',
    title: 'Aquaculture Stewardship Council',
    description:
      'Chứng nhận nuôi trồng thủy sản có trách nhiệm đối với môi trường và cộng đồng, áp dụng cho 100% vùng nuôi tôm sú và cá tra xuất khẩu sang EU.',
    certNumber: 'Mã chứng nhận: ASC-C-02481',
  },
  {
    code: 'BAP 4-Star',
    validity: 'Hiệu lực: 09/2027',
    title: 'Best Aquaculture Practices',
    description:
      'Đạt chuẩn 4 sao cao nhất cho cả 4 mắt xích: Trại giống, Nhà máy thức ăn, Ao nuôi và Nhà máy chế biến xuất khẩu sang Bắc Mỹ.',
    certNumber: 'Mã chứng nhận: BAP-P10492',
  },
  {
    code: 'BRCGS AA+',
    validity: 'Hiệu lực: 06/2027',
    title: 'Global Standard for Food Safety',
    description:
      'Đánh giá đột xuất hạng AA+ về kiểm soát an toàn thực phẩm, vệ sinh nhà xưởng và quản lý dị ứng nguyên liệu tại nhà máy Cần Thơ.',
    certNumber: 'Mã chứng nhận: BRC-918204',
  },
  {
    code: 'HACCP',
    validity: 'ISO 22000:2018',
    title: 'Hazard Analysis Critical Control',
    description:
      'Kiểm soát điểm tới hạn xuyên suốt quy trình tiếp nhận nguyên liệu, ngâm mạ băng, dò kim loại và cấp đông tâm -18°C.',
    certNumber: 'Mã chứng nhận: HACCP-VN486',
  },
  {
    code: 'FDA & SIMP',
    validity: 'Đã đăng ký',
    title: 'U.S. Food & Drug Administration',
    description:
      'Tuân thủ đầy đủ chương trình giám sát nhập khẩu thủy sản SIMP của Hoa Kỳ và quy định FSMA.',
    certNumber: 'FDA Reg: 194827104',
  },
  {
    code: 'HALAL',
    validity: 'Trung Đông & ASEAN',
    title: 'Chứng nhận Halal Quốc tế',
    description:
      'Dây chuyền chế biến tách biệt đáp ứng yêu cầu xuất khẩu sang UAE, Ả Rập Xê Út, Malaysia và Indonesia.',
    certNumber: 'Mã chứng nhận: HAL-VN-8821',
  },
];
