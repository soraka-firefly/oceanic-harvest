import { Droplets, Leaf, Sun } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { IMAGES } from '../data/seafoodData';

export function SustainabilityPage() {
  return (
    <>
      <section className="bg-ocean-navy text-on-ocean-navy py-14 border-b border-light-inverse-primary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin flex flex-col gap-gutter-md">
          <span className="font-label text-label-md text-light-inverse-primary uppercase tracking-wider">
            Cam kết ESG &amp; Nuôi trồng có trách nhiệm
          </span>
          <h1 className="font-headline text-display-md text-on-ocean-navy">
            Phát triển bền vững vùng ĐBSCL
          </h1>
          <p className="font-body text-body-lg text-ice-tint max-w-2xl">
            Bảo vệ hệ sinh thái rừng ngập mặn ven biển, tuần hoàn nước nuôi trồng và nâng cao thu nhập bền vững cho hơn 450 hộ nông dân liên kết.
          </p>
        </div>
      </section>

      <section className="py-section bg-icy-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-page-margin flex flex-col gap-gutter-xl">
          <div className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
            <ResilientImage
              src={IMAGES.sustainabilityFarm}
              alt="Tôm sú sinh thái bơi lội tự nhiên giữa hệ rễ đước và mặt nước bình minh tại vùng nuôi Đồng bằng sông Cửu Long"
              className="w-full h-80 sm:h-[460px] lg:h-[520px] object-cover object-center"
              fallbackLabel="Vùng nuôi tôm rừng sinh thái ĐBSCL"
            />
          </div>

          {/* ESG Impact Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-gutter-sm">
              <Leaf className="w-7 h-7 text-success" aria-hidden="true" />
              <h2 className="font-headline text-headline-md text-ocean-navy tabular-nums">
                1.200+ ha
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Diện tích vùng nuôi tôm rừng sinh thái đạt chuẩn ASC &amp; BAP tại Cà Mau và Sóc Trăng.
              </p>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-gutter-sm">
              <Droplets className="w-7 h-7 text-on-ice-tint" aria-hidden="true" />
              <h2 className="font-headline text-headline-md text-ocean-navy tabular-nums">
                85% Tuần hoàn
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Tỷ lệ nước thải nhà máy được xử lý đạt chuẩn loại A và tái sử dụng cho hệ thống làm mát.
              </p>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-gutter-sm">
              <Sun className="w-7 h-7 text-ocean-navy" aria-hidden="true" />
              <h2 className="font-headline text-headline-md text-ocean-navy tabular-nums">
                32% Năng lượng sạch
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Hệ thống điện mặt trời áp mái 2.4 MWp vận hành trực tiếp cho kho lạnh tại Cần Thơ.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
