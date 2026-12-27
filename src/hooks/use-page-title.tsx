import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage, type Language } from '@/contexts/LanguageContext';
import { useSettings } from '@/contexts/SettingsContext';

interface RouteSEO {
  title: string;
  description: string;
  robots?: string;
}

const BASE_URL = 'https://wismaeldorado.com';

const ROUTE_SEO: Record<Language, Record<string, RouteSEO>> = {
  id: {
    '/': {
      title: 'Wisma Eldorado | Penginapan Murah di Kota Waingapu — Pesan Online',
      description:
        'Penginapan murah, bersih, dan nyaman di pusat Kota Waingapu, Sumba Timur mulai Rp250.000/malam. Tersedia booking online dengan pembayaran mudah (Tunai, Transfer & QRIS).',
    },
    '/rooms': {
      title: 'Kamar & Tarif | Wisma Eldorado Waingapu, Sumba Timur',
      description:
        'Pilihan Kamar Double, Standar, dan Twin ber-AC di Wisma Eldorado Waingapu mulai Rp250.000 per malam. Lengkap dengan kamar mandi dalam, air panas, Wi-Fi, dan TV kabel.',
    },
    '/gallery': {
      title: 'Galeri Foto | Wisma Eldorado Waingapu',
      description:
        'Lihat galeri foto eksterior, lobi, serta kamar Deluxe, Standard, dan Twin di Wisma Eldorado Waingapu, Sumba Timur.',
    },
    '/booking': {
      title: 'Pesan Kamar Online | Wisma Eldorado Waingapu',
      description:
        'Reservasi kamar Wisma Eldorado Waingapu secara online dengan mudah. Cek ketersediaan kamar Deluxe, Standard, atau Twin untuk perjalanan bisnis dan wisata di Sumba Timur.',
    },
    '/contact': {
      title: 'Kontak & Lokasi | Wisma Eldorado Waingapu, Sumba Timur',
      description:
        'Alamat, peta Google Maps, nomor telepon, dan email resmi Wisma Eldorado di Jl. Matawai Amahu No.23, Kambajawa, Kec. Kota Waingapu, Kabupaten Sumba Timur, Nusa Tenggara Tim.',
    },
  },
  en: {
    '/': {
      title: 'Wisma Eldorado | Affordable Guesthouse in Central Waingapu — Book Online',
      description:
        'Affordable, clean, and quiet guesthouse in central Waingapu, East Sumba from Rp250,000/night. Online booking available with easy payment (Cash, Bank Transfer & QRIS).',
    },
    '/rooms': {
      title: 'Rooms & Rates | Wisma Eldorado Waingapu, East Sumba',
      description:
        'Explore Double, Standard, and Twin air-conditioned rooms at Wisma Eldorado Waingapu starting at Rp250,000 per night with private hot-water bathroom, Wi-Fi, and cable TV.',
    },
    '/gallery': {
      title: 'Photo Gallery | Wisma Eldorado Waingapu',
      description:
        'Browse photos of our rooms, 24-hour lobby, and exterior at Wisma Eldorado Waingapu, East Sumba.',
    },
    '/booking': {
      title: 'Book a Room Online | Wisma Eldorado Waingapu',
      description:
        'Reserve your stay at Wisma Eldorado Waingapu online. Choose from Deluxe, Standard, or Twin rooms for business or leisure in East Sumba.',
    },
    '/contact': {
      title: 'Contact & Location | Wisma Eldorado Waingapu, East Sumba',
      description:
        'Address, Google Maps directions, phone, and email for Wisma Eldorado at Jl. Matawai Amahu No.23, Kambajawa, Kec. Kota Waingapu, East Sumba, NTT.',
    },
  },
};

const usePageTitle = () => {
  const location = useLocation();
  const { lang } = useLanguage();
  const { settings } = useSettings();

  useEffect(() => {
    const pathname = location.pathname;
    const isAdmin = pathname.startsWith('/admin');
    const baseSeo = ROUTE_SEO[lang][pathname] ?? {
      title: isAdmin
        ? 'Admin Panel | Wisma Eldorado'
        : 'Wisma Eldorado Waingapu - East Sumba',
      description:
        lang === 'id'
          ? 'Penginapan nyaman dan strategis di pusat Kota Waingapu, Sumba Timur.'
          : 'Clean, comfortable boutique guesthouse in central Waingapu, East Sumba.',
      robots: isAdmin ? 'noindex, nofollow' : 'index, follow',
    };

    const title =
      pathname === '/' && lang === 'id' && settings.site_title
        ? settings.site_title
        : baseSeo.title;
    const description =
      pathname === '/' && lang === 'id' && settings.site_description
        ? settings.site_description
        : baseSeo.description;

    document.title = title;

    const setMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute('name', name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('description', description);
    if (settings.seo_keywords) {
      setMeta('keywords', settings.seo_keywords);
    }
    setMeta('robots', baseSeo.robots ?? 'index, follow');

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${BASE_URL}${pathname === '/' ? '/' : pathname}`);

    // Scope PWA manifest strictly to /admin routes
    let manifestLink = document.querySelector('link[rel="manifest"]');
    if (isAdmin) {
      if (!manifestLink) {
        manifestLink = document.createElement('link');
        manifestLink.setAttribute('rel', 'manifest');
        manifestLink.setAttribute('href', '/manifest.webmanifest');
        document.head.appendChild(manifestLink);
      }
    } else if (manifestLink) {
      manifestLink.remove();
    }
  }, [location.pathname, lang, settings]);
};

export default usePageTitle;
