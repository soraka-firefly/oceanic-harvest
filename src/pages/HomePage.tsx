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
  label: string;
  cities: string;
  cx: number;
  cy: number;
  routePath: string;
  portDetail: string;
}

const MARKET_REGIONS: MarketRegion[] = [
  {
    id: 'eu',
    label: 'EU · 36%',
    cities: 'Đức, Hà Lan, Pháp',
    cx: 420,
    cy: 95,
    routePath: 'M615,185 Q520,110 420,95',
    portDetail: 'Cảng Rotterdam, Hamburg, Antwerp · Thời gian vận chuyển 26–30 ngày',
  },
  {
    id: 'na',
    label: 'Bắc Mỹ · 28%',
    cities: 'Hoa Kỳ, Canada',
    cx: 165,
    cy: 115,
    routePath: 'M615,185 Q420,20 165,115',
    portDetail: 'Cảng Los Angeles, Houston, Vancouver · Thời gian vận chuyển 18–24 ngày',
  },
  {
    id: 'jp',
    label: 'Nhật & Hàn · 24%',
    cities: 'Tokyo, Osaka, Busan',
    cx: 695,
    cy: 125,
    routePath: 'M615,185 Q665,150 695,125',
    portDetail: 'Cảng Tokyo, Osaka, Busan · Thời gian vận chuyển 6–9 ngày',
  },
  {
    id: 'au',
    label: 'Úc & khác · 12%',
    cities: 'Sydney, Dubai, Anh',
    cx: 675,
    cy: 275,
    routePath: 'M615,185 Q650,235 675,275',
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
            alt="Tôm sú tươi và phi lê cá tra đặt trên đá vụn tại studio Oceanic Harvest Global"
            className="w-full h-full object-cover object-right opacity-75"
            fallbackLabel="Oceanic Harvest Global Export"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ocean-navy via-ocean-navy/85 to-ocean-navy/25" />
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

              {/* Minimalist World Map SVG */}
              <div className="w-full bg-light-surface-container-low rounded p-4 border border-light-outline-variant">
                <svg
                  viewBox="0 0 800 380"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Bản đồ thế giới tối giản hiển thị các thị trường xuất khẩu trọng điểm từ Việt Nam"
                >
                  {/* Simplified Continents Silhouette */}
                  <g fill="#CBD5E1">
                    <path d="M90,75 L210,60 L255,95 L220,145 L175,165 L145,190 L115,155 L75,125 Z" />
                    <path d="M195,205 L245,215 L275,260 L245,335 L215,345 L195,285 L180,235 Z" />
                    <path d="M365,65 L455,55 L485,95 L445,125 L395,125 L360,105 Z" />
                    <path d="M365,145 L455,140 L495,195 L465,285 L420,305 L385,250 L355,190 Z" />
                    <path d="M480,60 L665,65 L705,120 L670,175 L615,200 L565,195 L515,160 L485,115 Z" />
                    <path d="M625,245 L710,245 L725,305 L665,320 L620,290 Z" />
                  </g>

                  {/* Shipping Routes from Vietnam (615, 185) */}
                  <g fill="none">
                    {MARKET_REGIONS.map((region) => {
                      const isHighlighted = selectedMarket === region.id;
                      return (
                        <path
                          key={region.id}
                          d={region.routePath}
                          stroke={isHighlighted ? '#D12B38' : '#0284C7'}
                          strokeWidth={isHighlighted ? 3 : 2}
                          strokeDasharray="5 4"
                        />
                      );
                    })}
                  </g>

                  {/* Vietnam Origin Hub */}
                  <circle cx="615" cy="185" r="7" fill="#E63946" />
                  <circle cx="615" cy="185" r="12" fill="none" stroke="#E63946" strokeWidth="1.5" />

                  {/* Key Export Market Pins */}
                  {MARKET_REGIONS.map((region) => {
                    const isHighlighted = selectedMarket === region.id;
                    return (
                      <circle
                        key={region.id}
                        cx={region.cx}
                        cy={region.cy}
                        r={isHighlighted ? 8 : 6}
                        fill={isHighlighted ? '#D12B38' : '#0B2545'}
                        className="cursor-pointer transition-all duration-150"
                        onClick={() =>
                          setSelectedMarket((prev) => (prev === region.id ? null : region.id))
                        }
                      />
                    );
                  })}
                </svg>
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
