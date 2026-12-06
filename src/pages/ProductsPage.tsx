import { useState } from 'react';
import { ArrowRight, ZoomIn } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import {
  CATALOG_TABLE_ROWS,
  PRODUCTS,
  type PageRoute,
  type ProductCategory,
} from '../data/seafoodData';

interface ProductsPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenLightbox: (galleryId: string) => void;
}

type CategoryFilter = 'all' | ProductCategory;

export function ProductsPage({ onNavigate, onOpenLightbox }: ProductsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');

  const visibleRows =
    selectedCategory === 'all'
      ? CATALOG_TABLE_ROWS
      : CATALOG_TABLE_ROWS.filter((row) => row.category === selectedCategory);

  return (
    <>
      {/* Page Header Banner */}
      <section className="bg-ocean-navy text-on-ocean-navy py-14 border-b border-light-inverse-primary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin flex flex-col gap-gutter-md">
          <span className="font-label text-label-md text-light-inverse-primary uppercase tracking-wider">
            Thông số kỹ thuật B2B · Quy cách xuất khẩu
          </span>
          <h1 className="font-headline text-display-md text-on-ocean-navy">
            Danh mục sản phẩm thủy hải sản
          </h1>
          <p className="font-body text-body-lg text-ice-tint max-w-2xl">
            Tổng hợp quy cách đóng gói, tỷ lệ mạ băng, kích cỡ thương mại và phương pháp cấp đông cho nhà nhập khẩu bán buôn và chuỗi bán lẻ.
          </p>
        </div>
      </section>

      {/* Category Cards Overview */}
      <section className="py-section bg-icy-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {PRODUCTS.map((product) => (
              <article
                key={product.slug}
                onClick={() => onNavigate({ name: 'product-detail', slug: product.slug })}
                className="group cursor-pointer bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:shadow-sm hover:border-ocean-bright"
              >
                <div>
                  <div className="relative overflow-hidden bg-light-surface-container-low">
                    <ResilientImage
                      src={product.image}
                      alt={product.imageAlt}
                      className="w-full h-44 object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                      fallbackLabel={product.catalogTitle}
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenLightbox(product.slug);
                      }}
                      aria-label={`Phóng to ảnh ${product.catalogTitle}`}
                      className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded bg-ocean-navy/75 text-on-ocean-navy backdrop-blur-xs opacity-90 hover:opacity-100 hover:bg-ocean-navy transition-all duration-150"
                    >
                      <ZoomIn className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="p-5 flex flex-col gap-gutter-xs">
                    <h2 className="font-headline text-title-lg text-ocean-navy group-hover:underline">
                      {product.catalogTitle}
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {product.catalogSubtitle}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-4 pt-2 flex items-center justify-between border-t border-light-outline-variant/60">
                  <span className="font-label text-label-md text-on-ice-tint tabular-nums">
                    {product.sku}
                  </span>
                  <span className="inline-flex items-center gap-1 font-label text-label-md text-ocean-navy">
                    <span>Chi tiết</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* Technical Specifications Table */}
          <div className="flex flex-col gap-gutter-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
              <div>
                <h2 className="font-headline text-headline-md text-ocean-navy">
                  Bảng thông số kỹ thuật xuất khẩu
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  Đơn đặt hàng tối thiểu (MOQ): 1 container lạnh 20ft (~10 tấn) hoặc 40ft (~22 tấn).
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ name: 'contact' })}
                className="px-5 py-2.5 rounded bg-coral-cta text-on-coral-cta font-label text-label-lg self-start whitespace-nowrap hover:opacity-90 transition-opacity duration-150"
              >
                Đặt hàng theo quy cách riêng
              </button>
            </div>

            {/* Quick Category Filter for Table */}
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'all', label: 'Tất cả SKU' },
                  { id: 'vannamei', label: 'Tôm thẻ chân trắng' },
                  { id: 'black-tiger', label: 'Tôm sú' },
                  { id: 'pangasius', label: 'Cá tra' },
                  { id: 'value-added', label: 'Giá trị gia tăng' },
                ] as const
              ).map((tab) => {
                const isActive = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`px-3.5 py-1.5 rounded-sm font-label text-label-md whitespace-nowrap transition-colors ${
                      isActive
                        ? 'bg-ocean-navy text-on-ocean-navy'
                        : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-ocean-navy border border-light-outline-variant'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="w-full overflow-x-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-md">
              <table className="w-full text-left border-collapse min-w-[780px]">
                <thead className="bg-ocean-navy text-on-ocean-navy">
                  <tr>
                    <th scope="col" className="px-4 py-3.5 font-label text-label-md">
                      Mã SKU
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-label text-label-md">
                      Tên sản phẩm
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-label text-label-md">
                      Kích cỡ / Trọng lượng
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-label text-label-md">
                      Mạ băng (%)
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-label text-label-md">
                      Cấp đông
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-label text-label-md">
                      Đóng gói
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-label text-label-md">
                      Chứng nhận
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant">
                  {visibleRows.map((row) => (
                    <tr
                      key={row.sku}
                      onClick={() => onNavigate({ name: 'product-detail', slug: row.slug })}
                      className="hover:bg-light-surface-container-low cursor-pointer transition-colors"
                    >
                      <td className="px-4 py-3.5 font-body text-body-sm font-semibold text-ocean-navy tabular-nums whitespace-nowrap">
                        {row.sku}
                      </td>
                      <td className="px-4 py-3.5 font-body text-body-md text-light-on-surface font-medium hover:underline">
                        {row.name}
                      </td>
                      <td className="px-4 py-3.5 font-body text-body-md text-light-on-surface tabular-nums">
                        {row.sizes}
                      </td>
                      <td className="px-4 py-3.5 font-body text-body-md text-light-on-surface tabular-nums">
                        {row.glazing}
                      </td>
                      <td className="px-4 py-3.5 font-body text-body-md text-light-on-surface">
                        {row.freezing}
                      </td>
                      <td className="px-4 py-3.5 font-body text-body-sm text-light-on-surface-variant">
                        {row.packaging}
                      </td>
                      <td className="px-4 py-3.5 font-label text-label-md text-on-ice-tint whitespace-nowrap">
                        {row.certifications}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
