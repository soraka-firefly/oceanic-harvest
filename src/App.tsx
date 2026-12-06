import { useCallback, useEffect, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { ImageLightbox } from './components/ImageLightbox';
import { Layout } from './components/Layout';
import {
  GALLERY_ITEMS,
  PRODUCTS,
  type PageRoute,
  type ProductSlug,
} from './data/seafoodData';
import { CertificationsPage } from './pages/CertificationsPage';
import { ColdChainPage } from './pages/ColdChainPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductsPage } from './pages/ProductsPage';
import { SustainabilityPage } from './pages/SustainabilityPage';

const VALID_SLUGS = new Set<ProductSlug>(PRODUCTS.map((p) => p.slug));

function parsePathname(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '') return { name: 'home' };
  if (clean === '/products') return { name: 'products' };
  if (clean.startsWith('/products/')) {
    const slug = clean.slice('/products/'.length) as ProductSlug;
    if (VALID_SLUGS.has(slug)) {
      return { name: 'product-detail', slug };
    }
    return { name: 'products' };
  }
  if (clean === '/cold-chain') return { name: 'cold-chain' };
  if (clean === '/certifications') return { name: 'certifications' };
  if (clean === '/sustainability') return { name: 'sustainability' };
  if (clean === '/contact') return { name: 'contact' };
  return { name: 'home' };
}

function routeToPath(route: PageRoute): string {
  switch (route.name) {
    case 'home':
      return '/';
    case 'products':
      return '/products';
    case 'product-detail':
      return `/products/${route.slug}`;
    case 'cold-chain':
      return '/cold-chain';
    case 'certifications':
      return '/certifications';
    case 'sustainability':
      return '/sustainability';
    case 'contact':
      return '/contact';
  }
}

function getPageTitle(route: PageRoute): string {
  switch (route.name) {
    case 'home':
      return 'Trang chủ — Oceanic Harvest Global';
    case 'products':
      return 'Danh mục sản phẩm — Oceanic Harvest Global';
    case 'product-detail': {
      const product = PRODUCTS.find((p) => p.slug === route.slug);
      return product
        ? `Chi tiết: ${product.shortTitle} — Oceanic Harvest Global`
        : 'Chi tiết sản phẩm — Oceanic Harvest Global';
    }
    case 'cold-chain':
      return 'Chuỗi cung ứng lạnh — Oceanic Harvest Global';
    case 'certifications':
      return 'Chứng nhận & Thị trường — Oceanic Harvest Global';
    case 'sustainability':
      return 'Phát triển bền vững — Oceanic Harvest Global';
    case 'contact':
      return 'Liên hệ & Yêu cầu bảng giá — Oceanic Harvest Global';
  }
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => parsePathname(window.location.pathname));
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const navigate = useCallback((nextRoute: PageRoute) => {
    const targetPath = routeToPath(nextRoute);
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const openLightbox = useCallback((galleryId: string) => {
    const foundIndex = GALLERY_ITEMS.findIndex((item) => item.id === galleryId);
    setLightboxIndex(foundIndex >= 0 ? foundIndex : 0);
  }, []);

  useEffect(() => {
    document.title = getPageTitle(route);
  }, [route]);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parsePathname(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const routeKey = route.name === 'product-detail' ? `${route.name}-${route.slug}` : route.name;

  return (
    <MotionConfig reducedMotion="user">
      <Layout currentRoute={route} onNavigate={navigate}>
        <motion.div
          key={routeKey}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {route.name === 'home' && (
            <HomePage onNavigate={navigate} onOpenLightbox={openLightbox} />
          )}
          {route.name === 'products' && (
            <ProductsPage onNavigate={navigate} onOpenLightbox={openLightbox} />
          )}
          {route.name === 'product-detail' && (
            <ProductDetailPage
              slug={route.slug}
              onNavigate={navigate}
              onOpenLightbox={openLightbox}
            />
          )}
          {route.name === 'cold-chain' && (
            <ColdChainPage onOpenLightbox={openLightbox} />
          )}
          {route.name === 'certifications' && <CertificationsPage />}
          {route.name === 'sustainability' && <SustainabilityPage />}
          {route.name === 'contact' && (
            <ContactPage initialProductInterest={route.productInterest} />
          )}
        </motion.div>
      </Layout>

      <ImageLightbox
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        onNavigate={navigate}
      />
    </MotionConfig>
  );
}
