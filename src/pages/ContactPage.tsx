import { type FormEvent, useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ContactPageProps {
  initialProductInterest?: string;
}

const PRODUCT_OPTIONS = [
  'Tôm thẻ chân trắng (Vannamei)',
  'Tôm sú (Black Tiger)',
  'Cá tra phi lê (Pangasius)',
  'Sản phẩm giá trị gia tăng (VAT)',
];

const INCOTERM_OPTIONS = [
  'FOB Cảng Cát Lái (TP.HCM)',
  'CIF Cảng đích (EU / US / Nhật Bản)',
  'CFR / DDP theo thỏa thuận',
];

export function ContactPage({ initialProductInterest }: ContactPageProps) {
  const [companyName, setCompanyName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [productGroup, setProductGroup] = useState(
    initialProductInterest && PRODUCT_OPTIONS.includes(initialProductInterest)
      ? initialProductInterest
      : PRODUCT_OPTIONS[0]
  );
  const [incoterms, setIncoterms] = useState(INCOTERM_OPTIONS[0]);
  const [technicalNotes, setTechnicalNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  useEffect(() => {
    if (initialProductInterest && PRODUCT_OPTIONS.includes(initialProductInterest)) {
      setProductGroup(initialProductInterest);
    }
  }, [initialProductInterest]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!companyName.trim()) {
      setFormError('Vui lòng nhập tên doanh nghiệp.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(workEmail.trim())) {
      setFormError('Vui lòng nhập địa chỉ email công việc hợp lệ.');
      return;
    }

    const code = `OHG-RFQ-${String(Math.floor(10000 + Math.random() * 90000))}`;
    setSubmittedCode(code);
  };

  return (
    <>
      <section className="bg-ocean-navy text-on-ocean-navy py-14 border-b border-light-inverse-primary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin flex flex-col gap-gutter-md">
          <span className="font-label text-label-md text-light-inverse-primary uppercase tracking-wider">
            Phòng Kinh doanh Xuất khẩu B2B
          </span>
          <h1 className="font-headline text-display-md text-on-ocean-navy">
            Yêu cầu bảng giá &amp; Liên hệ
          </h1>
          <p className="font-body text-body-lg text-ice-tint max-w-2xl">
            Cung cấp thông số sản phẩm, tỷ lệ mạ băng và cảng đến để nhận báo giá FOB / CIF chính xác trong vòng 24 giờ làm việc.
          </p>
        </div>
      </section>

      <section className="py-section bg-icy-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* B2B RFQ Form */}
          <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 sm:p-8">
            <h2 className="font-headline text-headline-md text-ocean-navy mb-2">
              Biểu mẫu Yêu cầu Báo giá (RFQ)
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mb-6">
              Dành cho nhà nhập khẩu, chuỗi siêu thị và đối tác OEM.
            </p>

            {submittedCode ? (
              <div className="p-6 rounded-md bg-ice-tint border border-ocean-bright/40 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-ocean-navy font-headline text-title-lg">
                  <CheckCircle2 className="w-6 h-6 text-success shrink-0" aria-hidden="true" />
                  <span>Yêu cầu báo giá đã được ghi nhận ({submittedCode})</span>
                </div>
                <p className="font-body text-body-md text-on-ice-tint">
                  Cảm ơn <strong>{companyName}</strong>. Bộ phận Kinh doanh Xuất khẩu sẽ gửi báo giá <strong>{incoterms}</strong> cho nhóm <strong>{productGroup}</strong> tới email <strong>{workEmail}</strong> trong vòng 24 giờ làm việc.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedCode(null);
                    setTechnicalNotes('');
                  }}
                  className="self-start mt-2 px-5 py-2.5 rounded bg-ocean-navy text-on-ocean-navy font-label text-label-lg hover:opacity-90"
                >
                  Tạo yêu cầu báo giá mới
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-ocean-navy">
                      Tên doanh nghiệp *
                    </span>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Ví dụ: Nordic Seafood Group GmbH"
                      className="w-full px-4 py-2.5 rounded border border-light-outline-variant bg-icy-white text-light-on-surface font-body text-body-md focus:border-ocean-bright focus:outline-none focus:ring-1 focus:ring-ocean-bright"
                    />
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-ocean-navy">
                      Email công việc *
                    </span>
                    <input
                      type="email"
                      value={workEmail}
                      onChange={(e) => setWorkEmail(e.target.value)}
                      placeholder="procurement@company.com"
                      className="w-full px-4 py-2.5 rounded border border-light-outline-variant bg-icy-white text-light-on-surface font-body text-body-md focus:border-ocean-bright focus:outline-none focus:ring-1 focus:ring-ocean-bright"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-ocean-navy">
                      Nhóm sản phẩm quan tâm
                    </span>
                    <select
                      value={productGroup}
                      onChange={(e) => setProductGroup(e.target.value)}
                      className="w-full px-4 py-2.5 rounded border border-light-outline-variant bg-icy-white text-light-on-surface font-body text-body-md focus:border-ocean-bright focus:outline-none focus:ring-1 focus:ring-ocean-bright"
                    >
                      {PRODUCT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-md text-ocean-navy">
                      Điều kiện giao hàng (Incoterms)
                    </span>
                    <select
                      value={incoterms}
                      onChange={(e) => setIncoterms(e.target.value)}
                      className="w-full px-4 py-2.5 rounded border border-light-outline-variant bg-icy-white text-light-on-surface font-body text-body-md focus:border-ocean-bright focus:outline-none focus:ring-1 focus:ring-ocean-bright"
                    >
                      {INCOTERM_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-ocean-navy">
                    Yêu cầu kỹ thuật (Kích cỡ, tỷ lệ mạ băng, đóng gói, cảng đến)
                  </span>
                  <textarea
                    rows={4}
                    value={technicalNotes}
                    onChange={(e) => setTechnicalNotes(e.target.value)}
                    placeholder="Ví dụ: Cần báo giá 2 container 40ft Tôm thẻ PD IQF size 21/25, mạ băng 15%, đóng túi 1kg, giao cảng Rotterdam."
                    className="w-full px-4 py-2.5 rounded border border-light-outline-variant bg-icy-white text-light-on-surface font-body text-body-md focus:border-ocean-bright focus:outline-none focus:ring-1 focus:ring-ocean-bright"
                  />
                </label>

                {formError && (
                  <p className="font-body text-body-sm text-light-error" role="alert">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-2 px-6 py-3.5 rounded bg-coral-cta text-on-coral-cta font-label text-label-lg hover:opacity-90 transition-opacity duration-150 self-start"
                >
                  Gửi yêu cầu bảng giá ngay
                </button>
              </form>
            )}
          </div>

          {/* Offices & Export Contacts */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-on-ice-tint uppercase">
                Văn phòng giao dịch quốc tế
              </span>
              <h3 className="font-headline text-title-lg text-ocean-navy">
                TP. Hồ Chí Minh
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Tầng 12, Tòa nhà Maritime Trade Center, Quận 1, TP. Hồ Chí Minh, Việt Nam.
              </p>
              <p className="font-body text-body-sm font-semibold text-ocean-navy tabular-nums">
                Hotline: +84 28 3829 4500 · export@oceanicharvest.vn
              </p>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-on-ice-tint uppercase">
                Nhà máy chế biến &amp; Kho lạnh
              </span>
              <h3 className="font-headline text-title-lg text-ocean-navy">
                KCN Trà Nóc, Cần Thơ
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Lô B4, Khu công nghiệp Trà Nóc II, Quận Ô Môn, TP. Cần Thơ, Việt Nam.
              </p>
              <p className="font-body text-body-sm font-semibold text-ocean-navy tabular-nums">
                Mã xuất khẩu EU: DL 486 · BRCGS Grade AA+
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
