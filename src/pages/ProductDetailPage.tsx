import { useState } from 'react';
import { FileText, Receipt, ZoomIn } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { PRODUCTS, type PageRoute, type ProductSlug } from '../data/seafoodData';

interface ProductDetailPageProps {
  slug: ProductSlug;
  onNavigate: (route: PageRoute) => void;
  onOpenLightbox: (galleryId: string) => void;
}

export function ProductDetailPage({
  slug,
  onNavigate,
  onOpenLightbox,
}: ProductDetailPageProps) {
  const [pdfNoticeOpen, setPdfNoticeOpen] = useState(false);

  const product = PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];

  const handleDownloadSpecSheet = () => {
    setPdfNoticeOpen(true);

    const specText = [
      'OCEANIC HARVEST GLOBAL JSC — B2B EXPORT SPECIFICATION SHEET',
      '============================================================',
      `SKU: ${product.sku}`,
      `Product: ${product.name}`,
      `Reference: ${product.scientificLine}`,
      '',
      'COMMERCIAL PARAMETERS:',
      `- ${product.detailMetrics.sizeTitle}: ${product.detailMetrics.sizeValue}`,
      `- ${product.detailMetrics.glazingTitle}: ${product.detailMetrics.glazingValue}`,
      `- ${product.detailMetrics.freezingTitle}: ${product.detailMetrics.freezingValue}`,
      `- Certifications: ${product.certifications.join(', ')}`,
      '',
      'PACKAGING & CONTAINER LOADING:',
      ...product.packagingSpecs.map(
        (spec) => `- ${spec.label}: ${spec.value} (${spec.description})`
      ),
      '',
      'EXPORT OFFICE:',
      'EU Approval Code: DL 486 | FDA Reg: 194827104',
      'Email: export@oceanicharvest.vn | Tel: +84 28 3829 4500',
    ].join('\n');

    const blob = new Blob([specText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = product.pdfFilename.replace('.pdf', '.txt');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin py-3 flex flex-wrap items-center gap-gutter-sm font-body text-body-sm text-light-on-surface-variant">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'home' })}
            className="hover:text-ocean-navy"
          >
            Trang chủ
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'products' })}
            className="hover:text-ocean-navy"
          >
            Danh mục sản phẩm
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-ocean-navy font-medium">{product.shortTitle}</span>
        </div>
      </div>

      {/* Product Hero Detail */}
      <section className="py-section bg-icy-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <button
              type="button"
              onClick={() => onOpenLightbox(product.slug)}
              className="group relative rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest text-left w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean-bright"
            >
              <ResilientImage
                src={product.image}
                alt={product.imageAlt}
                className="w-full aspect-[4/3] object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                fallbackLabel={product.name}
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-ocean-navy/80 text-on-ocean-navy font-label text-label-md backdrop-blur-xs">
                <ZoomIn className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Phóng to ảnh</span>
              </span>
            </button>
            <div className="flex flex-wrap items-center gap-2 text-label-md text-on-ice-tint">
              {product.certifications.map((cert, index) => (
                <span key={cert} className="inline-flex items-center gap-2 font-label">
                  {index > 0 && (
                    <span aria-hidden="true" className="text-light-outline">
                      ·
                    </span>
                  )}
                  <span>{cert}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div>
              <span className="font-label text-label-md text-on-ice-tint uppercase tracking-wider tabular-nums">
                {product.scientificLine}
              </span>
              <h1 className="font-headline text-display-md text-ocean-navy mt-2">
                {product.name}
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant mt-3">
                {product.heroDescription}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md p-5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant">
              <div>
                <span className="block font-label text-label-md text-light-on-surface-variant">
                  {product.detailMetrics.sizeTitle}
                </span>
                <span className="font-headline text-title-lg text-ocean-navy tabular-nums">
                  {product.detailMetrics.sizeValue}
                </span>
              </div>
              <div>
                <span className="block font-label text-label-md text-light-on-surface-variant">
                  {product.detailMetrics.glazingTitle}
                </span>
                <span className="font-headline text-title-lg text-ocean-navy tabular-nums">
                  {product.detailMetrics.glazingValue}
                </span>
              </div>
              <div>
                <span className="block font-label text-label-md text-light-on-surface-variant">
                  {product.detailMetrics.freezingTitle}
                </span>
                <span className="font-headline text-title-lg text-ocean-navy tabular-nums">
                  {product.detailMetrics.freezingValue}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <button
                type="button"
                onClick={() =>
                  onNavigate({
                    name: 'contact',
                    productInterest: product.rfqCategoryOption,
                  })
                }
                className="inline-flex items-center gap-gutter-sm px-6 py-3.5 rounded bg-coral-cta text-on-coral-cta font-label text-label-lg whitespace-nowrap hover:opacity-90 transition-opacity"
              >
                <Receipt className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Yêu cầu báo giá FOB/CIF</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadSpecSheet}
                className="inline-flex items-center gap-gutter-sm px-6 py-3.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-ocean-navy font-label text-label-lg whitespace-nowrap hover:bg-ice-tint transition-colors"
              >
                <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Tải bảng thông số kỹ thuật (PDF)</span>
              </button>
            </div>

            {pdfNoticeOpen && (
              <div className="p-4 rounded bg-ice-tint border border-ocean-bright text-on-ice-tint font-body text-body-sm flex items-center justify-between gap-gutter-md">
                <span>
                  Tài liệu kỹ thuật <strong>{product.pdfFilename}</strong> đã được tải xuống — vui lòng liên hệ phòng xuất khẩu nếu cần bản ký số đầy đủ.
                </span>
                <button
                  type="button"
                  onClick={() => setPdfNoticeOpen(false)}
                  className="font-label text-label-md underline shrink-0"
                >
                  Đóng
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Carton Packaging & Container Loading */}
      <section className="py-section bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin flex flex-col gap-gutter-lg">
          <div>
            <span className="font-label text-label-md text-on-ice-tint uppercase tracking-wider">
              Logistics &amp; Đóng gói xuất khẩu
            </span>
            <h2 className="font-headline text-headline-md text-ocean-navy mt-1">
              Quy cách đóng thùng carton &amp; Xếp container
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {product.packagingSpecs.map((spec) => (
              <div
                key={spec.label}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6"
              >
                <span className="font-label text-label-md text-light-on-surface-variant">
                  {spec.label}
                </span>
                <p className="font-headline text-title-lg text-ocean-navy mt-2 tabular-nums">
                  {spec.value}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                  {spec.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Optional Size & Glazing Spec Table */}
      {product.specRows && product.specRows.length > 0 && (
        <section className="py-section bg-icy-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-page-margin flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-ocean-navy">
              Bảng thông số quy cách theo kích cỡ
            </h2>
            <div className="w-full overflow-x-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-md">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead className="bg-ocean-navy text-on-ocean-navy">
                  <tr>
                    <th scope="col" className="px-4 py-3.5 font-label text-label-md">
                      Dạng sản phẩm
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-label text-label-md">
                      Kích cỡ (con/lb)
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-label text-label-md">
                      Tỷ lệ mạ băng
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-label text-label-md">
                      Xử lý STPP / Non-STPP
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-label text-label-md">
                      Hạn sử dụng (-18°C)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant">
                  {product.specRows.map((row) => (
                    <tr key={row.form}>
                      <td className="px-4 py-3.5 font-body text-body-md font-medium text-ocean-navy">
                        {row.form}
                      </td>
                      <td className="px-4 py-3.5 font-body text-body-md tabular-nums">
                        {row.sizes}
                      </td>
                      <td className="px-4 py-3.5 font-body text-body-md tabular-nums">
                        {row.glazing}
                      </td>
                      <td className="px-4 py-3.5 font-body text-body-md">
                        {row.treatment}
                      </td>
                      <td className="px-4 py-3.5 font-body text-body-md tabular-nums">
                        {row.shelfLife}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Related Product Switcher */}
      <section className="py-12 bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin flex flex-col gap-gutter-md">
          <h3 className="font-headline text-title-lg text-ocean-navy">
            Các dòng sản phẩm xuất khẩu khác
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
            {PRODUCTS.filter((p) => p.slug !== product.slug).map((other) => (
              <button
                key={other.slug}
                type="button"
                onClick={() => onNavigate({ name: 'product-detail', slug: other.slug })}
                className="text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 hover:border-ocean-bright transition-colors flex flex-col gap-1"
              >
                <span className="font-label text-label-md text-on-ice-tint tabular-nums">
                  {other.sku}
                </span>
                <span className="font-headline text-title-md text-ocean-navy">
                  {other.shortTitle}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
