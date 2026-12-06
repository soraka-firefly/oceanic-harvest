import { type FormEvent, useState } from 'react';
import { Gauge, QrCode, SearchX, ZoomIn } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { IMAGES, TRACEABILITY_LOTS, type TraceabilityLot } from '../data/seafoodData';

const SAMPLE_LOT_CODES = Object.keys(TRACEABILITY_LOTS);

interface ColdChainPageProps {
  onOpenLightbox: (galleryId: string) => void;
}

export function ColdChainPage({ onOpenLightbox }: ColdChainPageProps) {
  const [lotInput, setLotInput] = useState('OHG-2026-VN0486');
  const [activeLot, setActiveLot] = useState<TraceabilityLot | null>(
    TRACEABILITY_LOTS['OHG-2026-VN0486']
  );
  const [searchedCode, setSearchedCode] = useState('OHG-2026-VN0486');

  const performLookup = (code: string) => {
    const normalized = code.trim().toUpperCase();
    setSearchedCode(normalized);
    setActiveLot(TRACEABILITY_LOTS[normalized] ?? null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    performLookup(lotInput);
  };

  return (
    <>
      {/* Hero Banner */}
      <section className="bg-ocean-navy text-on-ocean-navy py-14 border-b border-light-inverse-primary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-light-inverse-primary uppercase tracking-wider">
              Cold Chain &amp; Traceability
            </span>
            <h1 className="font-headline text-display-md text-on-ocean-navy">
              Chuỗi cung ứng lạnh -18°C toàn diện
            </h1>
            <p className="font-body text-body-lg text-ice-tint max-w-2xl">
              Từ lúc thu hoạch tại ao nuôi đến khi giao container lạnh tại cảng đích, chuỗi lạnh không đứt gãy giúp giữ nguyên độ ngọt tự nhiên, kết cấu thịt và an toàn vi sinh.
            </p>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-gutter-md">
            <div className="bg-light-surface-container-lowest/10 border border-light-inverse-primary/25 rounded-md p-5">
              <span className="font-headline text-headline-lg text-on-ocean-navy tabular-nums">
                -40°C
              </span>
              <p className="font-body text-body-sm text-ice-tint mt-1">
                Nhiệt độ hầm cấp đông IQF siêu tốc
              </p>
            </div>
            <div className="bg-light-surface-container-lowest/10 border border-light-inverse-primary/25 rounded-md p-5">
              <span className="font-headline text-headline-lg text-on-ocean-navy tabular-nums">
                -18°C
              </span>
              <p className="font-body text-body-sm text-ice-tint mt-1">
                Kho lạnh bảo quản &amp; container xuất khẩu
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Processing Plant Showcase */}
      <section className="py-section bg-icy-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <button
            type="button"
            onClick={() => onOpenLightbox('cold-chain-facility')}
            className="group relative lg:col-span-6 rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest text-left w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean-bright"
          >
            <ResilientImage
              src={IMAGES.coldChainFacility}
              alt="Dây chuyền chế biến thủy sản chuẩn EU và băng chuyền cấp đông IQF"
              className="w-full h-96 object-cover transition-transform duration-200 group-hover:scale-[1.02]"
              fallbackLabel="Nhà máy chế biến Cần Thơ · BRCGS AA+"
            />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-ocean-navy/80 text-on-ocean-navy font-label text-label-md backdrop-blur-xs">
              <ZoomIn className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Phóng to ảnh nhà máy</span>
            </span>
          </button>
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-lg text-ocean-navy">
              Nhà máy chế biến tự động hóa tại Cần Thơ
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Sở hữu 4 dây chuyền cấp đông băng chuyền IQF công suất 60 tấn thành phẩm/ngày và hệ thống kho lạnh sức chứa 4.500 tấn đạt tiêu chuẩn BRCGS Grade AA+.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5">
                <Gauge className="w-7 h-7 text-on-ice-tint" aria-hidden="true" />
                <h3 className="font-headline text-title-md text-ocean-navy mt-2">
                  Xử lý trong 4 giờ
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                  Nguyên liệu sống từ ao nuôi về nhà máy bằng xe bảo ôn oxy hóa.
                </p>
              </div>
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5">
                <QrCode className="w-7 h-7 text-on-ice-tint" aria-hidden="true" />
                <h3 className="font-headline text-title-md text-ocean-navy mt-2">
                  Truy xuất điện tử 100%
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                  Quét mã lô trên thùng carton để xem hồ sơ ao nuôi và kết quả test kháng sinh.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Traceability Lookup & Container Telemetry */}
      <section className="py-section bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-sm text-ocean-navy">
              Tra cứu mã lô truy xuất nguồn gốc
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Dành cho đối tác nhập khẩu kiểm tra nhật ký sản xuất và nhiệt độ container.
            </p>
            <form onSubmit={handleSubmit} className="flex gap-gutter-sm">
              <input
                type="text"
                value={lotInput}
                onChange={(e) => setLotInput(e.target.value)}
                placeholder="Nhập mã lô (VD: OHG-2026-VN0486)"
                aria-label="Mã lô sản xuất"
                className="flex-1 min-w-0 px-4 py-2.5 rounded border border-light-outline-variant bg-icy-white text-ocean-navy font-body text-body-md tabular-nums focus:border-ocean-bright focus:outline-none focus:ring-1 focus:ring-ocean-bright"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded bg-ocean-navy text-on-ocean-navy font-label text-label-lg whitespace-nowrap hover:opacity-90 transition-opacity"
              >
                Tra cứu
              </button>
            </form>

            <div className="pt-2 border-t border-light-outline-variant flex flex-wrap items-center gap-2">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Mã lô mẫu:
              </span>
              {SAMPLE_LOT_CODES.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    setLotInput(code);
                    performLookup(code);
                  }}
                  className={`font-label text-label-md tabular-nums px-2 py-1 rounded-sm transition-colors ${
                    searchedCode === code
                      ? 'bg-ice-tint text-on-ice-tint'
                      : 'text-ocean-navy hover:bg-light-surface-container-low'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-gutter-md">
            {activeLot ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-headline text-title-lg text-ocean-navy tabular-nums">
                    Kết quả mẫu: Lô #{activeLot.lotCode}
                  </h3>
                  <span className="px-3 py-1 rounded-sm bg-success text-on-success font-label text-label-md">
                    {activeLot.status}
                  </span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {activeLot.productName} · {activeLot.containerNo}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-md pt-3 border-t border-light-outline-variant">
                  <div>
                    <span className="block font-label text-label-md text-light-on-surface-variant">
                      Vùng nuôi
                    </span>
                    <span className="font-body text-body-sm font-semibold text-ocean-navy">
                      {activeLot.farmZone}
                    </span>
                  </div>
                  <div>
                    <span className="block font-label text-label-md text-light-on-surface-variant">
                      Ngày cấp đông
                    </span>
                    <span className="font-body text-body-sm font-semibold text-ocean-navy tabular-nums">
                      {activeLot.freezingDate}
                    </span>
                  </div>
                  <div>
                    <span className="block font-label text-label-md text-light-on-surface-variant">
                      Nhiệt độ tâm
                    </span>
                    <span className="font-body text-body-sm font-semibold text-ocean-navy tabular-nums">
                      {activeLot.coreTemp}
                    </span>
                  </div>
                  <div>
                    <span className="block font-label text-label-md text-light-on-surface-variant">
                      Cảng đích
                    </span>
                    <span className="font-body text-body-sm font-semibold text-ocean-navy">
                      {activeLot.destinationPort}
                    </span>
                  </div>
                </div>
                <div className="pt-2 border-t border-light-outline-variant flex items-center justify-between font-body text-body-sm text-light-on-surface-variant">
                  <span>Kiểm nghiệm dư lượng: {activeLot.antibioticTest}</span>
                </div>
              </>
            ) : (
              <div className="py-4 flex flex-col items-start gap-2">
                <div className="flex items-center gap-2 text-ocean-navy font-headline text-title-md">
                  <SearchX className="w-5 h-5 text-warning" aria-hidden="true" />
                  <span>Không tìm thấy hồ sơ cho mã lô “{searchedCode || 'trống'}”</span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Vui lòng kiểm tra lại ký tự trên nhãn thùng carton hoặc chọn một mã lô mẫu để xem hồ sơ truy xuất nguồn gốc điện tử.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setLotInput('OHG-2026-VN0486');
                    performLookup('OHG-2026-VN0486');
                  }}
                  className="font-label text-label-md text-ocean-navy underline mt-1"
                >
                  Khôi phục mã lô mẫu OHG-2026-VN0486
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
