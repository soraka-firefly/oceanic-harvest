import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, Receipt, X } from 'lucide-react';
import type { GalleryItem, PageRoute } from '../data/seafoodData';
import { ResilientImage } from './ResilientImage';

interface ImageLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  onNavigate: (route: PageRoute) => void;
}

export function ImageLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
  onNavigate,
}: ImageLightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  const handlePrev = () => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    if (activeIndex === null) return;
    onChangeIndex((activeIndex + 1) % items.length);
  };

  return (
    <AnimatePresence>
      {isOpen && activeItem && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Thư viện hình ảnh: ${activeItem.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-ocean-navy/92 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-6xl w-full mx-auto flex items-center justify-between gap-4 text-on-ocean-navy"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-label text-label-md text-light-inverse-primary tabular-nums whitespace-nowrap">
                {activeIndex + 1} / {items.length}
              </span>
              <span aria-hidden="true" className="text-light-inverse-primary/40">
                ·
              </span>
              <span className="font-label text-label-md text-ice-tint truncate">
                {activeItem.category}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng cửa sổ xem ảnh"
              className="inline-flex items-center justify-center w-11 h-11 rounded bg-light-surface-container-lowest/10 border border-light-inverse-primary/30 text-on-ocean-navy hover:bg-light-surface-container-lowest/20 transition-colors shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Image Stage + Info */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-6xl w-full mx-auto my-auto py-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
          >
            {/* Main Image Frame */}
            <div className="lg:col-span-8 relative flex items-center justify-center">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Ảnh trước"
                className="absolute left-3 z-10 inline-flex items-center justify-center w-11 h-11 rounded bg-ocean-navy/80 border border-light-inverse-primary/35 text-on-ocean-navy hover:bg-ocean-navy transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="w-full rounded-md overflow-hidden border border-light-inverse-primary/25 bg-ocean-navy shadow-lg"
              >
                <ResilientImage
                  src={activeItem.src}
                  alt={activeItem.alt}
                  className="w-full max-h-[56vh] object-contain bg-ocean-navy"
                  fallbackLabel={activeItem.title}
                />
              </motion.div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Ảnh kế tiếp"
                className="absolute right-3 z-10 inline-flex items-center justify-center w-11 h-11 rounded bg-ocean-navy/80 border border-light-inverse-primary/35 text-on-ocean-navy hover:bg-ocean-navy transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Technical Details Panel */}
            <div className="lg:col-span-4 bg-light-surface-container-lowest/10 border border-light-inverse-primary/25 rounded-md p-6 flex flex-col gap-4 text-on-ocean-navy">
              <div>
                <p className="font-label text-label-md text-light-inverse-primary">
                  {activeItem.category}
                </p>
                <h2 className="font-headline text-headline-sm text-on-ocean-navy mt-1">
                  {activeItem.title}
                </h2>
              </div>

              <p className="font-body text-body-md text-ice-tint leading-relaxed">
                {activeItem.caption}
              </p>

              <div className="pt-3 border-t border-light-inverse-primary/20 font-label text-label-md text-light-inverse-primary tabular-nums">
                {activeItem.specs}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {activeItem.rfqCategoryOption ? (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate({
                        name: 'contact',
                        productInterest: activeItem.rfqCategoryOption,
                      });
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-coral-cta text-on-coral-cta font-label text-label-lg whitespace-nowrap hover:opacity-90 transition-opacity"
                  >
                    <Receipt className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Yêu cầu báo giá</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate({ name: 'contact' });
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-coral-cta text-on-coral-cta font-label text-label-lg whitespace-nowrap hover:opacity-90 transition-opacity"
                  >
                    <Receipt className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Yêu cầu bảng giá B2B</span>
                  </button>
                )}

                {activeItem.productSlug && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate({
                        name: 'product-detail',
                        slug: activeItem.productSlug!,
                      });
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded border border-light-inverse-primary/35 text-on-ocean-navy font-label text-label-lg whitespace-nowrap hover:bg-light-surface-container-lowest/10 transition-colors"
                  >
                    <span>Thông số chi tiết</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Thumbnail Strip */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-6xl w-full mx-auto flex items-center justify-center gap-2.5 overflow-x-auto pb-1"
          >
            {items.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeIndex(idx)}
                  aria-label={`Xem ảnh ${item.title}`}
                  aria-current={isSelected ? 'true' : undefined}
                  className={`relative shrink-0 w-20 h-14 rounded overflow-hidden border-2 transition-all duration-150 ${
                    isSelected
                      ? 'border-light-inverse-primary opacity-100 scale-105'
                      : 'border-transparent opacity-60 hover:opacity-90'
                  }`}
                >
                  <ResilientImage
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    fallbackLabel={item.title}
                  />
                </button>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
