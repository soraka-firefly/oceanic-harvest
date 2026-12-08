import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  Factory,
  FlaskConical,
  Globe,
  Images,
  Receipt,
  ShieldCheck,
  Ship,
  Snowflake,
  Waves,
  ZoomIn,
} from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import {
  IMAGES,
  PRODUCTS,
  type PageRoute,
  type ProductCategory,
} from '../data/seafoodData';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenLightbox: (galleryId: string) => void;
}

type FilterOption = 'all' | ProductCategory;

interface MarketRegion {
  id: 'eu' | 'na' | 'jp' | 'au';
  shortLabel: string;
  label: string;
  cities: string;
  cx: number;
  cy: number;
  labelDx: number;
  labelDy: number;
  routePath: string;
  portDetail: string;
}

const MARKET_REGIONS: MarketRegion[] = [
  {
    id: 'eu',
    shortLabel: 'EU',
    label: 'EU · 36%',
    cities: 'Đức, Hà Lan, Pháp',
    cx: 376,
    cy: 124,
    labelDx: 0,
    labelDy: -16,
    routePath: 'M620,224 Q494,186 376,124',
    portDetail: 'Cảng Rotterdam, Hamburg, Antwerp · Thời gian vận chuyển 26–30 ngày',
  },
  {
    id: 'na',
    shortLabel: 'Bắc Mỹ',
    label: 'Bắc Mỹ · 28%',
    cities: 'Hoa Kỳ, Canada',
    cx: 96,
    cy: 164,
    labelDx: 0,
    labelDy: -16,
    routePath: 'M620,224 L96,164',
    portDetail: 'Cảng Los Angeles, Houston, Vancouver · Thời gian vận chuyển 18–24 ngày',
  },
  {
    id: 'jp',
    shortLabel: 'Nhật & Hàn',
    label: 'Nhật & Hàn · 24%',
    cities: 'Tokyo, Osaka, Busan',
    cx: 696,
    cy: 162,
    labelDx: 10,
    labelDy: -16,
    routePath: 'M620,224 Q668,200 696,162',
    portDetail: 'Cảng Tokyo, Osaka, Busan · Thời gian vận chuyển 6–9 ngày',
  },
  {
    id: 'au',
    shortLabel: 'Úc & khác',
    label: 'Úc & khác · 12%',
    cities: 'Sydney, Dubai, Anh',
    cx: 724,
    cy: 338,
    labelDx: 0,
    labelDy: 24,
    routePath: 'M620,224 Q686,270 724,338',
    portDetail: 'Cảng Sydney, Jebel Ali, Felixstowe · Thời gian vận chuyển 12–25 ngày',
  },
];

const FILTER_TABS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'vannamei', label: 'Tôm thẻ chân trắng' },
  { id: 'black-tiger', label: 'Tôm sú' },
  { id: 'pangasius', label: 'Cá tra' },
  { id: 'value-added', label: 'Sản phẩm giá trị gia tăng' },
];

export function HomePage({ onNavigate, onOpenLightbox }: HomePageProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');
  const [selectedMarket, setSelectedMarket] = useState<MarketRegion['id'] | null>(null);

  const filteredProducts =
    activeFilter === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeFilter);

  const activeMarketInfo = MARKET_REGIONS.find((m) => m.id === selectedMarket);

  return (
    <>
      {/* Full-Bleed Dark Ocean Blue Hero Section */}
      <section className="relative bg-ocean-navy text-on-ocean-navy overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={IMAGES.hero}
            alt="Ghẹ xanh tươi sống tung bọt nước trong trẻo tại Oceanic Harvest Global"
            className="w-full h-full object-cover object-right opacity-100"
            fallbackLabel="Oceanic Harvest Global Export"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ocean-navy via-ocean-navy/85 via-45% to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-ocean-navy/90 via-ocean-navy/35 via-30% to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-page-margin py-16 lg:py-section-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-xl">
            <div className="max-w-2xl flex flex-col gap-gutter-lg">
              <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1.5 rounded-sm bg-light-surface-container-lowest/10 border border-light-inverse-primary/30">
                <ShieldCheck className="w-4 h-4 text-light-inverse-primary shrink-0" aria-hidden="true" />
                <span className="font-label text-label-md text-light-inverse-primary">
                  NHÀ XUẤT KHẨU THỦY HẢI SẢN B2B · MÃ DL 486
                </span>
              </div>

              <h1 className="font-headline text-display-lg text-on-ocean-navy text-balance">
                Thủy hải sản Việt Nam chuẩn mực xuất khẩu toàn cầu
              </h1>

              <p className="font-body text-body-lg text-ice-tint text-pretty max-w-prose">
                Cung ứng tôm sú, tôm thẻ chân trắng và phi lê cá tra cấp đông IQF/Block với chuỗi cung ứng lạnh khép kín -18°C, truy xuất nguồn gốc minh bạch từ vùng nuôi ĐBSCL đến cảng nhập khẩu.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'contact' })}
                  className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3.5 rounded bg-coral-cta text-on-coral-cta font-label text-label-lg whitespace-nowrap transition-all duration-150 hover:opacity-90 hover:-translate-y-0.5"
                >
                  <Receipt className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Yêu cầu bảng giá FOB/CIF</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'products' })}
                  className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3.5 rounded border border-light-inverse-primary/40 bg-ocean-navy/60 text-on-ocean-navy font-label text-label-lg whitespace-nowrap transition-colors duration-150 hover:bg-ocean-navy"
                >
                  <span>Xem danh mục sản phẩm</span>
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenLightbox('hero')}
              className="self-start lg:self-end inline-flex items-center gap-2 px-4 py-2.5 rounded bg-ocean-navy/75 border border-light-inverse-primary/35 text-on-ocean-navy font-label text-label-md whitespace-nowrap backdrop-blur-xs hover:bg-ocean-navy transition-colors duration-150"
            >
              <Images className="w-4 h-4 text-light-inverse-primary shrink-0" aria-hidden="true" />
              <span>Xem thư viện ảnh (6)</span>
            </button>
          </div>

          {/* 3-Column Quick Stats Bar */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg pt-6 border-t border-light-inverse-primary/25">
            <div className="flex items-start gap-gutter-md">
              <Globe className="w-7 h-7 text-light-inverse-primary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-headline text-title-lg text-on-ocean-navy">
                  Đạt chuẩn EU / US / Nhật Bản
                </p>
                <p className="font-body text-body-sm text-ice-tint mt-1">
                  Kiểm nghiệm kháng sinh 100% lô hàng theo quy định FDA, EFSA và MHLW.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-gutter-md">
              <Snowflake className="w-7 h-7 text-light-inverse-primary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-headline text-title-lg text-on-ocean-navy tabular-nums">
                  Chuỗi cung ứng lạnh -18°C
                </p>
                <p className="font-body text-body-sm text-ice-tint mt-1">
                  Cấp đông siêu tốc IQF -40°C, giám sát nhiệt độ container lạnh liên tục 24/7.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-gutter-md">
              <Award className="w-7 h-7 text-light-inverse-primary shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-headline text-title-lg text-on-ocean-navy">
                  Chứng nhận ASC &amp; BAP
                </p>
                <p className="font-body text-body-sm text-ice-tint mt-1">
                  Vùng nuôi liên kết bền vững, truy xuất nguồn gốc điện tử theo mã lô.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase with Category Filter */}
      <section className="py-16 lg:py-section-lg bg-icy-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div className="max-w-2xl">
              <span className="font-label text-label-md text-on-ice-tint uppercase tracking-wider">
                Danh mục xuất khẩu chủ lực
              </span>
              <h2 className="font-headline text-headline-lg text-ocean-navy mt-2">
                Sản phẩm thủy hải sản B2B
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant mt-2">
                Thông số kích cỡ, tỷ lệ mạ băng và quy cách cấp đông tùy chỉnh theo yêu cầu từng thị trường nhập khẩu.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'products' })}
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-ocean-navy hover:underline shrink-0 self-start md:self-auto"
            >
              <span>Xem toàn bộ bảng thông số</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Category Filter Tabs */}
          <div>
            <div
              role="tablist"
              aria-label="Bộ lọc danh mục sản phẩm"
              className="inline-flex flex-wrap items-center gap-gutter-sm p-1.5 rounded bg-light-surface-container-low border border-light-outline-variant"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-4 py-2 rounded-sm font-label text-label-lg whitespace-nowrap transition-colors duration-150 ${
                      isSelected
                        ? 'bg-ocean-navy text-on-ocean-navy'
                        : 'text-light-on-surface-variant hover:text-ocean-navy'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.article
                  key={product.slug}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="group h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-sm"
                >
                  <div>
                    <div className="relative aspect-[4/3] bg-light-surface-container-low overflow-hidden">
                      <button
                        type="button"
                        onClick={() => onNavigate({ name: 'product-detail', slug: product.slug })}
                        className="w-full h-full block text-left"
                      >
                        <ResilientImage
                          src={product.image}
                          alt={product.imageAlt}
                          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                          fallbackLabel={product.catalogTitle}
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenLightbox(product.slug)}
                        aria-label={`Phóng to ảnh ${product.name}`}
                        className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded bg-ocean-navy/75 text-on-ocean-navy backdrop-blur-xs opacity-90 hover:opacity-100 hover:bg-ocean-navy transition-all duration-150"
                      >
                        <ZoomIn className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="p-5 flex flex-col gap-gutter-sm">
                      <span className="self-start font-label text-label-md text-on-ice-tint">
                        {product.categoryLabel}
                      </span>
                      <h3 className="font-headline text-title-md text-ocean-navy">
                        <button
                          type="button"
                          onClick={() => onNavigate({ name: 'product-detail', slug: product.slug })}
                          className="text-left hover:underline"
                        >
                          {product.name === 'Tôm thẻ chân trắng bóc vỏ (PD / PDTO)'
                            ? 'Tôm thẻ bóc vỏ (PD/PDTO)'
                            : product.name === 'Tôm sú nguyên con (HOSO / HLSO)'
                              ? 'Tôm sú nguyên con (HOSO)'
                              : product.name === 'Phi lê cá tra trắng (Well-trimmed)'
                                ? 'Phi lê cá tra (Well-trimmed)'
                                : 'Tôm Nobashi & Tẩm bột'}
                        </button>
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {product.homeCardSubtitle}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 flex flex-col gap-gutter-md">
                    <div className="grid grid-cols-3 gap-gutter-xs py-3 border-y border-light-outline-variant">
                      <div>
                        <span className="block font-label text-label-md text-light-on-surface-variant">
                          Kích cỡ
                        </span>
                        <span className="font-body text-body-sm font-semibold text-ocean-navy tabular-nums">
                          {product.homeSpecs.sizeLabel}
                        </span>
                      </div>
                      <div>
                        <span className="block font-label text-label-md text-light-on-surface-variant">
                          Mạ băng
                        </span>
                        <span className="font-body text-body-sm font-semibold text-ocean-navy tabular-nums">
                          {product.homeSpecs.glazingLabel}
                        </span>
                      </div>
                      <div>
                        <span className="block font-label text-label-md text-light-on-surface-variant">
                          Cấp đông
                        </span>
                        <span className="font-body text-body-sm font-semibold text-ocean-navy">
                          {product.homeSpecs.freezingLabel}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <button
                        type="button"
                        onClick={() => onNavigate({ name: 'product-detail', slug: product.slug })}
                        className="font-label text-label-md text-ocean-navy hover:underline whitespace-nowrap"
                      >
                        Thông số chi tiết
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({
                            name: 'contact',
                            productInterest: product.rfqCategoryOption,
                          })
                        }
                        className="px-3.5 py-2 rounded bg-coral-cta text-on-coral-cta font-label text-label-md whitespace-nowrap hover:opacity-90 transition-opacity duration-150"
                      >
                        Yêu cầu giá
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 4-Step Visual Diagram: Chuỗi cung ứng lạnh có thể truy xuất nguồn gốc */}
      <section className="py-16 lg:py-section-lg bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div className="max-w-2xl">
              <span className="font-label text-label-md text-on-ice-tint uppercase tracking-wider">
                Kiểm soát nhiệt độ khép kín
              </span>
              <h2 className="font-headline text-headline-lg text-ocean-navy mt-2">
                Chuỗi cung ứng lạnh có thể truy xuất nguồn gốc
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant mt-2">
                Mỗi thùng hàng xuất khẩu đều gắn mã QR truy xuất ngược về đúng ao nuôi, ngày thu hoạch và nhật ký nhiệt độ container.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'cold-chain' })}
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-ocean-navy hover:underline shrink-0 self-start md:self-auto"
            >
              <span>Khám phá quy trình chi tiết</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="w-11 h-11 rounded bg-ocean-navy text-on-ocean-navy flex items-center justify-center">
                  <FlaskConical className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="font-label text-label-md text-on-ice-tint tabular-nums">
                  BƯỚC 1/4
                </span>
              </div>
              <h3 className="font-headline text-title-lg text-ocean-navy">Trại giống</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Con giống sạch bệnh (SPF), xét nghiệm PCR 100% trước khi thả nuôi, không sử dụng kháng sinh cấm.
              </p>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="w-11 h-11 rounded bg-ocean-navy text-on-ocean-navy flex items-center justify-center">
                  <Waves className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="font-label text-label-md text-on-ice-tint tabular-nums">
                  BƯỚC 2/4
                </span>
              </div>
              <h3 className="font-headline text-title-lg text-ocean-navy">
                Nuôi trồng bền vững
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Liên kết 1.200 ha vùng nuôi đạt chuẩn ASC &amp; BAP tại Đồng bằng sông Cửu Long, ghi nhật ký điện tử.
              </p>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="w-11 h-11 rounded bg-ocean-navy text-on-ocean-navy flex items-center justify-center">
                  <Factory className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="font-label text-label-md text-on-ice-tint tabular-nums">
                  BƯỚC 3/4
                </span>
              </div>
              <h3 className="font-headline text-title-lg text-ocean-navy">
                Nhà máy chế biến
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Chế biến khép kín chuẩn BRC Grade AA, cấp đông siêu tốc IQF ở -40°C giữ nguyên cấu trúc thớ thịt.
              </p>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="w-11 h-11 rounded bg-ocean-navy text-on-ocean-navy flex items-center justify-center">
                  <Ship className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="font-label text-label-md text-on-ice-tint tabular-nums">
                  BƯỚC 4/4
                </span>
              </div>
              <h3 className="font-headline text-title-lg text-ocean-navy">
                Xuất khẩu container lạnh
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Container lạnh 40ft Reefer duy trì -18°C ổn định, cảm biến IoT cập nhật vị trí và nhiệt độ theo thời gian thực.
              </p>
            </div>
          </div>

          {/* Documentary Processing Plant Visual Strip */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden items-stretch">
            <button
              type="button"
              onClick={() => onOpenLightbox('cold-chain-facility')}
              className="group relative lg:col-span-7 overflow-hidden bg-light-surface-container-low text-left min-h-[260px]"
            >
              <ResilientImage
                src={IMAGES.coldChainFacility}
                alt="Dây chuyền chế biến tự động và băng chuyền cấp đông IQF tại nhà máy Cần Thơ"
                className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                fallbackLabel="Nhà máy chế biến tự động Cần Thơ"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-ocean-navy/80 text-on-ocean-navy font-label text-label-md backdrop-blur-xs">
                <ZoomIn className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Phóng to ảnh nhà máy</span>
              </span>
            </button>
            <div className="lg:col-span-5 p-6 lg:p-8 flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md text-on-ice-tint uppercase tracking-wider">
                  Nhà máy KCN Trà Nóc · Cần Thơ
                </span>
                <h3 className="font-headline text-headline-sm text-ocean-navy">
                  Dây chuyền cấp đông siêu tốc IQF chuẩn BRCGS Grade AA+
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  4 dây chuyền băng chuyền inox tự động công suất 60 tấn thành phẩm/ngày và kho lạnh 4.500 tấn, đảm bảo nguyên liệu tươi sống được xử lý khép kín trong vòng 4 giờ.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'cold-chain' })}
                  className="inline-flex items-center gap-1.5 font-label text-label-lg text-ocean-navy hover:underline whitespace-nowrap"
                >
                  <span>Tra cứu mã lô QR trực tuyến</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Export Markets Section */}
      <section className="py-16 lg:py-section-lg bg-icy-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            {/* Left Column: Certifications */}
            <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
              <div>
                <span className="font-label text-label-md text-on-ice-tint uppercase tracking-wider">
                  Tuân thủ tiêu chuẩn quốc tế
                </span>
                <h2 className="font-headline text-headline-lg text-ocean-navy mt-2">
                  Chứng nhận &amp; Thị trường xuất khẩu
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant mt-3">
                  Hệ thống quản lý an toàn thực phẩm được kiểm định định kỳ bởi các tổ chức quốc tế độc lập, đáp ứng rào cản kỹ thuật khắt khe tại 38 quốc gia.
                </p>
              </div>

              {/* Monochrome Certification Logos */}
              <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-3 gap-gutter-md">
                {[
                  { code: 'ASC', sub: 'Aquaculture' },
                  { code: 'BAP', sub: '4-Star Certified' },
                  { code: 'BRCGS', sub: 'Grade AA+' },
                  { code: 'HACCP', sub: 'ISO 22000' },
                  { code: 'FDA', sub: 'US Registered' },
                ].map((cert) => (
                  <div
                    key={cert.code}
                    className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-4 flex flex-col items-center justify-center gap-1 text-center"
                  >
                    <span className="font-headline text-title-lg text-ocean-navy tracking-tight">
                      {cert.code}
                    </span>
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      {cert.sub}
                    </span>
                  </div>
                ))}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'certifications' })}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-ocean-navy hover:underline"
                >
                  <span>Xem hồ sơ chứng nhận &amp; kết quả kiểm nghiệm</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Column: Minimalist World Map */}
            <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <h3 className="font-headline text-title-lg text-ocean-navy">
                  Mạng lưới xuất khẩu trọng điểm
                </h3>
                <span className="font-label text-label-md text-on-ice-tint tabular-nums">
                  38+ Quốc gia · 18.500 tấn/năm
                </span>
              </div>

              {/* 3D Maritime Strategy Map with Interactive Market Pins */}
              <div className="relative w-full aspect-video bg-ocean-navy rounded overflow-hidden border border-light-outline-variant">
                <ResilientImage
                  src={IMAGES.exportStrategyMap}
                  alt="Bản đồ hàng hải 3D tầm nhìn chiến lược xuất khẩu thủy hải sản từ Việt Nam tới EU, Bắc Mỹ, Nhật Bản và Úc"
                  className="w-full h-full object-cover"
                  fallbackLabel="Bản đồ mạng lưới xuất khẩu toàn cầu"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ocean-navy/75 via-transparent to-transparent"
                />

                <svg
                  viewBox="0 0 800 450"
                  className="absolute inset-0 w-full h-full"
                  role="img"
                  aria-label="Bản đồ hàng hải 3D tương tác hiển thị 4 tuyến xuất khẩu trọng điểm từ Việt Nam"
                >
                  <defs>
                    <marker
                      id="route-arrow-default"
                      viewBox="0 0 18 10"
                      refX="16"
                      refY="5"
                      markerWidth="18"
                      markerHeight="10"
                      markerUnits="userSpaceOnUse"
                      orient="auto"
                    >
                      <path d="M0,1.5 L8,5 L0,8.5 Z" fill="#93CCFF" fillOpacity="0.85" />
                    </marker>
                    <marker
                      id="route-arrow-active"
                      viewBox="0 0 18 10"
                      refX="17"
                      refY="5"
                      markerWidth="18"
                      markerHeight="10"
                      markerUnits="userSpaceOnUse"
                      orient="auto"
                    >
                      <path d="M0,1 L9,5 L0,9 Z" fill="#D12B38" />
                    </marker>
                  </defs>

                  {/* Highlighted Maritime Route Overlay */}
                  <g fill="none">
                    {MARKET_REGIONS.map((region) => {
                      const isHighlighted = selectedMarket === region.id;
                      return (
                        <path
                          key={region.id}
                          d={region.routePath}
                          stroke={isHighlighted ? '#D12B38' : '#93CCFF'}
                          strokeWidth={isHighlighted ? 3.2 : 1.75}
                          strokeOpacity={isHighlighted ? 0.95 : 0.6}
                          strokeDasharray={isHighlighted ? '8 5' : '4 5'}
                          strokeLinecap="round"
                          markerEnd={
                            isHighlighted
                              ? 'url(#route-arrow-active)'
                              : 'url(#route-arrow-default)'
                          }
                          className="transition-opacity duration-200"
                        />
                      );
                    })}
                  </g>

                  {/* Vietnam Origin Hub */}
                  <g className="pointer-events-none">
                    <circle cx="620" cy="224" r="14" fill="none" stroke="#D12B38" strokeWidth="1.75" strokeOpacity="0.85" />
                    <circle cx="620" cy="224" r="6" fill="#D12B38" stroke="#FFFFFF" strokeWidth="1.5" />
                    <text
                      x="602"
                      y="248"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      stroke="#0B2545"
                      strokeWidth="3.5"
                      paintOrder="stroke"
                      fontSize="12"
                      fontWeight="700"
                    >
                      Việt Nam
                    </text>
                  </g>

                  {/* Key Export Market Interactive Pins */}
                  {MARKET_REGIONS.map((region) => {
                    const isHighlighted = selectedMarket === region.id;
                    return (
                      <g
                        key={region.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`Chọn thị trường ${region.label}: ${region.cities}`}
                        aria-pressed={isHighlighted}
                        onClick={() =>
                          setSelectedMarket((prev) => (prev === region.id ? null : region.id))
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedMarket((prev) => (prev === region.id ? null : region.id));
                          }
                        }}
                        className="cursor-pointer focus:outline-none"
                      >
                        <circle cx={region.cx} cy={region.cy} r="20" fill="transparent" />
                        <circle
                          cx={region.cx}
                          cy={region.cy}
                          r={isHighlighted ? 14 : 11}
                          fill={isHighlighted ? '#D12B38' : '#0284C7'}
                          fillOpacity={isHighlighted ? 0.28 : 0.22}
                          className="transition-all duration-150"
                        />
                        <circle
                          cx={region.cx}
                          cy={region.cy}
                          r={isHighlighted ? 8 : 6}
                          fill={isHighlighted ? '#D12B38' : '#93CCFF'}
                          stroke="#FFFFFF"
                          strokeWidth="2"
                          className="transition-all duration-150"
                        />
                        <text
                          x={region.cx + region.labelDx}
                          y={region.cy + region.labelDy}
                          textAnchor="middle"
                          fill={isHighlighted ? '#FFFFFF' : '#E7F2FF'}
                          stroke="#0B2545"
                          strokeWidth="3.5"
                          paintOrder="stroke"
                          fontSize="12"
                          fontWeight="700"
                        >
                          {region.shortLabel}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <button
                  type="button"
                  onClick={() => onOpenLightbox('export-strategy-map')}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-ocean-navy/85 border border-light-inverse-primary/35 text-on-ocean-navy font-label text-label-md backdrop-blur-xs hover:bg-ocean-navy transition-colors whitespace-nowrap"
                >
                  <ZoomIn className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Phóng to bản đồ chiến lược</span>
                </button>
              </div>

              {activeMarketInfo && (
                <div className="px-4 py-2.5 rounded bg-ice-tint border border-ocean-bright/30 flex items-center justify-between gap-2 text-on-ice-tint font-body text-body-sm">
                  <span>
                    <strong>{activeMarketInfo.label}:</strong> {activeMarketInfo.portDetail}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedMarket(null)}
                    className="font-label text-label-md underline shrink-0"
                  >
                    Đóng
                  </button>
                </div>
              )}

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md pt-2">
                {MARKET_REGIONS.map((region) => {
                  const isHighlighted = selectedMarket === region.id;
                  return (
                    <button
                      key={region.id}
                      type="button"
                      onClick={() =>
                        setSelectedMarket((prev) => (prev === region.id ? null : region.id))
                      }
                      className={`text-left p-2 -m-2 rounded transition-colors ${
                        isHighlighted ? 'bg-ice-tint' : 'hover:bg-light-surface-container-low'
                      }`}
                    >
                      <p className="font-headline text-title-md text-ocean-navy tabular-nums">
                        {region.label}
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {region.cities}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
