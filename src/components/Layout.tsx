import { type FormEvent, type ReactNode, useState } from 'react';
import { CheckCircle2, Menu, X } from 'lucide-react';
import type { PageRoute } from '../data/seafoodData';

interface LayoutProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  children: ReactNode;
}

function BrandLogoMark({ variant = 'header' }: { variant?: 'header' | 'footer' }) {
  if (variant === 'footer') {
    return (
      <svg className="w-8 h-8 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect width="36" height="36" rx="8" fill="#0284C7" />
        <path d="M8 20C11 16 15 16 18 19C21 22 25 22 28 18" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M8 25C11 21 15 21 18 24C21 27 25 27 28 23" stroke="#E7F2FF" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="18" cy="11" r="2.5" fill="#E63946" />
      </svg>
    );
  }
  return (
    <svg className="w-9 h-9 text-ocean-navy shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect width="36" height="36" rx="8" fill="currentColor" />
      <path d="M8 20C11 16 15 16 18 19C21 22 25 22 28 18" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M8 25C11 21 15 21 18 24C21 27 25 27 28 23" stroke="#F8FAFC" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="18" cy="11" r="2.5" fill="#E63946" />
    </svg>
  );
}

export function Layout({ currentRoute, onNavigate, children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Footer quick quote form state
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [productNote, setProductNote] = useState('');
  const [footerError, setFooterError] = useState<string | null>(null);
  const [footerSubmittedRef, setFooterSubmittedRef] = useState<string | null>(null);

  const isProductsActive =
    currentRoute.name === 'products' || currentRoute.name === 'product-detail';

  const navItems: { label: string; route: PageRoute; active: boolean }[] = [
    { label: 'Danh mục sản phẩm', route: { name: 'products' }, active: isProductsActive },
    { label: 'Chuỗi cung ứng lạnh', route: { name: 'cold-chain' }, active: currentRoute.name === 'cold-chain' },
    { label: 'Chứng nhận', route: { name: 'certifications' }, active: currentRoute.name === 'certifications' },
    { label: 'Phát triển bền vững', route: { name: 'sustainability' }, active: currentRoute.name === 'sustainability' },
    { label: 'Liên hệ', route: { name: 'contact' }, active: currentRoute.name === 'contact' },
  ];

  const handleNavClick = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  const handleFooterSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFooterError(null);

    if (!company.trim()) {
      setFooterError('Vui lòng nhập tên doanh nghiệp.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setFooterError('Vui lòng nhập email công việc hợp lệ.');
      return;
    }

    const refCode = `RFQ-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setFooterSubmittedRef(refCode);
    setCompany('');
    setEmail('');
    setProductNote('');
  };

  return (
    <div className="min-h-screen bg-icy-white text-light-on-surface font-body flex flex-col">
      {/* Sticky White Header */}
      <header className="sticky top-0 z-50 bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin h-20 flex items-center justify-between gap-4 lg:gap-8">
          <button
            type="button"
            onClick={() => handleNavClick({ name: 'home' })}
            className="flex items-center gap-gutter-sm shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean-bright rounded"
          >
            <BrandLogoMark variant="header" />
            <div className="flex flex-col">
              <span className="font-headline text-title-md text-ocean-navy leading-none whitespace-nowrap">
                OCEANIC HARVEST
              </span>
              <span className="font-label text-label-md text-on-ice-tint tracking-wider whitespace-nowrap mt-0.5">
                GLOBAL EXPORT
              </span>
            </div>
          </button>

          <nav aria-label="Điều hướng chính" className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.route)}
                aria-current={item.active ? 'page' : undefined}
                className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ocean-bright ${
                  item.active
                    ? 'text-ocean-navy border-b-2 border-ocean-bright pb-1'
                    : 'text-light-on-surface-variant hover:text-ocean-navy pb-1 border-b-2 border-transparent'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick({ name: 'contact' })}
              className="inline-flex items-center justify-center gap-gutter-sm px-4 sm:px-5 py-2.5 rounded bg-coral-cta text-on-coral-cta font-label text-label-lg whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean-navy"
            >
              <span>Yêu cầu bảng giá</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-light-outline-variant text-ocean-navy hover:bg-light-surface-container-low"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Điều hướng di động"
            className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 flex flex-col gap-1"
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.route)}
                className={`w-full text-left px-3 py-2.5 rounded font-label text-label-lg transition-colors ${
                  item.active
                    ? 'bg-ice-tint text-ocean-navy'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-ocean-navy'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Clean Dark Ocean Blue Footer with Integrated B2B Direct Contact Form */}
      <footer className="bg-ocean-navy text-on-ocean-navy border-t border-light-inverse-primary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          {/* Brand & Navigation Links */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-xl">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <BrandLogoMark variant="footer" />
                <span className="font-headline text-title-lg text-on-ocean-navy">
                  Oceanic Harvest Global
                </span>
              </div>
              <p className="font-body text-body-sm text-ice-tint leading-relaxed">
                Công ty Cổ phần Xuất nhập khẩu Thủy hải sản Oceanic Harvest Global. Nhà máy chế biến tại KCN Trà Nóc, Cần Thơ &amp; Văn phòng giao dịch TP. Hồ Chí Minh.
              </p>
              <div className="flex flex-col gap-1 font-body text-body-sm text-light-inverse-primary tabular-nums">
                <span>Mã xuất khẩu EU: DL 486 · FDA: 194827104</span>
                <span>export@oceanicharvest.vn · +84 28 3829 4500</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm items-start">
                <h3 className="font-headline text-title-md text-on-ocean-navy">Giải pháp B2B</h3>
                <button
                  type="button"
                  onClick={() => handleNavClick({ name: 'products' })}
                  className="font-body text-body-sm text-ice-tint hover:text-on-ocean-navy hover:underline text-left"
                >
                  Danh mục sản phẩm
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick({ name: 'cold-chain' })}
                  className="font-body text-body-sm text-ice-tint hover:text-on-ocean-navy hover:underline text-left"
                >
                  Chuỗi cung ứng lạnh
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick({ name: 'certifications' })}
                  className="font-body text-body-sm text-ice-tint hover:text-on-ocean-navy hover:underline text-left"
                >
                  Chứng nhận chất lượng
                </button>
              </div>

              <div className="flex flex-col gap-gutter-sm items-start">
                <h3 className="font-headline text-title-md text-on-ocean-navy">Doanh nghiệp</h3>
                <button
                  type="button"
                  onClick={() => handleNavClick({ name: 'sustainability' })}
                  className="font-body text-body-sm text-ice-tint hover:text-on-ocean-navy hover:underline text-left"
                >
                  Phát triển bền vững
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick({ name: 'contact' })}
                  className="font-body text-body-sm text-ice-tint hover:text-on-ocean-navy hover:underline text-left"
                >
                  Yêu cầu bảng giá
                </button>
                <button
                  type="button"
                  onClick={() => handleNavClick({ name: 'contact' })}
                  className="font-body text-body-sm text-ice-tint hover:text-on-ocean-navy hover:underline text-left"
                >
                  Liên hệ xuất khẩu
                </button>
              </div>
            </div>
          </div>

          {/* Integrated B2B Direct Contact Form */}
          <div className="lg:col-span-5 bg-light-surface-container-lowest/10 border border-light-inverse-primary/25 rounded-md p-6">
            <h3 className="font-headline text-title-lg text-on-ocean-navy">
              Liên hệ báo giá nhanh (B2B)
            </h3>
            <p className="font-body text-body-sm text-ice-tint mt-1 mb-4">
              Nhận bảng giá FOB/CIF và thông số đóng container trong 24 giờ.
            </p>

            {footerSubmittedRef ? (
              <div className="p-4 rounded bg-success/20 border border-light-inverse-primary/30 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-on-ocean-navy font-label text-label-lg">
                  <CheckCircle2 className="w-5 h-5 text-light-inverse-primary shrink-0" />
                  <span>Đã tiếp nhận yêu cầu ({footerSubmittedRef})</span>
                </div>
                <p className="font-body text-body-sm text-ice-tint">
                  Phòng kinh doanh xuất khẩu sẽ phản hồi bảng giá chi tiết qua email trong vòng 24 giờ làm việc.
                </p>
                <button
                  type="button"
                  onClick={() => setFooterSubmittedRef(null)}
                  className="self-start font-label text-label-md text-light-inverse-primary hover:underline mt-1"
                >
                  Gửi yêu cầu khác
                </button>
              </div>
            ) : (
              <form onSubmit={handleFooterSubmit} className="flex flex-col gap-gutter-sm" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Tên doanh nghiệp"
                    aria-label="Tên doanh nghiệp"
                    className="w-full px-3.5 py-2.5 rounded border border-light-inverse-primary/30 bg-ocean-navy text-on-ocean-navy placeholder:text-light-inverse-primary/70 font-body text-body-sm focus:border-ocean-bright focus:outline-none focus:ring-1 focus:ring-ocean-bright"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email công việc"
                    aria-label="Email công việc"
                    className="w-full px-3.5 py-2.5 rounded border border-light-inverse-primary/30 bg-ocean-navy text-on-ocean-navy placeholder:text-light-inverse-primary/70 font-body text-body-sm focus:border-ocean-bright focus:outline-none focus:ring-1 focus:ring-ocean-bright"
                  />
                </div>
                <input
                  type="text"
                  value={productNote}
                  onChange={(e) => setProductNote(e.target.value)}
                  placeholder="Sản phẩm & số lượng container dự kiến (VD: Tôm sú 16/20 - 1x40ft)"
                  aria-label="Sản phẩm và số lượng"
                  className="w-full px-3.5 py-2.5 rounded border border-light-inverse-primary/30 bg-ocean-navy text-on-ocean-navy placeholder:text-light-inverse-primary/70 font-body text-body-sm focus:border-ocean-bright focus:outline-none focus:ring-1 focus:ring-ocean-bright"
                />
                {footerError && (
                  <p className="font-body text-body-sm text-light-error-container" role="alert">
                    {footerError}
                  </p>
                )}
                <button
                  type="submit"
                  className="mt-1 w-full px-5 py-2.5 rounded bg-coral-cta text-on-coral-cta font-label text-label-lg hover:opacity-90 transition-opacity duration-150"
                >
                  Gửi yêu cầu báo giá
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="border-t border-light-inverse-primary/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-page-margin py-4 flex flex-col sm:flex-row items-center justify-between gap-gutter-sm font-body text-body-sm text-light-inverse-primary">
            <span>© 2026 Oceanic Harvest Global JSC. Bảo lưu mọi quyền.</span>
            <span>Chuỗi cung ứng lạnh -18°C · Xuất khẩu thủy hải sản Việt Nam</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
