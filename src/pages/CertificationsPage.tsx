import { CERTIFICATIONS } from '../data/seafoodData';

export function CertificationsPage() {
  return (
    <>
      <section className="bg-ocean-navy text-on-ocean-navy py-14 border-b border-light-inverse-primary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin flex flex-col gap-gutter-md">
          <span className="font-label text-label-md text-light-inverse-primary uppercase tracking-wider">
            Quản lý chất lượng &amp; Pháp lý xuất khẩu
          </span>
          <h1 className="font-headline text-display-md text-on-ocean-navy">
            Chứng nhận quốc tế &amp; Kiểm nghiệm
          </h1>
          <p className="font-body text-body-lg text-ice-tint max-w-2xl">
            Đáp ứng đầy đủ tiêu chuẩn an toàn thực phẩm, kiểm dịch và truy xuất nguồn gốc của Liên minh Châu Âu (EU), Hoa Kỳ (FDA), Nhật Bản (MHLW) và Anh Quốc.
          </p>
        </div>
      </section>

      {/* Certifications Grid */}
      <section className="py-section bg-icy-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {CERTIFICATIONS.map((cert) => (
              <article
                key={cert.code}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col justify-between gap-gutter-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-headline text-headline-md text-ocean-navy">
                      {cert.code}
                    </span>
                    <span className="font-label text-label-md text-on-ice-tint tabular-nums">
                      {cert.validity}
                    </span>
                  </div>
                  <h2 className="font-headline text-title-lg text-ocean-navy">
                    {cert.title}
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant mt-2">
                    {cert.description}
                  </p>
                </div>
                <span className="font-label text-label-md text-on-ice-tint tabular-nums pt-3 border-t border-light-outline-variant/60">
                  {cert.certNumber}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
