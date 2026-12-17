import { formatPrice } from "@/lib/utils";
import type { GuideFaq } from "@/types/catalog";
import type { ShopCategorySlug } from "@/lib/site-config";

export type CategoryQuickFact = {
  label: string;
  value: string;
};

export type CategoryMoneyExtras = {
  productCount?: number;
  pricedCount?: number;
  paseoPrice?: number;
  saringanPrice?: number;
  bundaEliaPrice?: number;
};

export type CategoryMoneySeo = {
  fallbackMinPrice: number;
  fallbackMaxPrice: number;
  dateModified: string;
  keywords: string[];
  clusterSlugs?: string[];
  title: (minPrice: number, maxPrice: number, extras?: CategoryMoneyExtras) => string;
  description: (minPrice: number, maxPrice: number, extras?: CategoryMoneyExtras) => string;
  h1: (minPrice: number, maxPrice: number, extras?: CategoryMoneyExtras) => string;
  speakable: (minPrice: number, maxPrice: number, extras?: CategoryMoneyExtras) => string;
  facts: (minPrice: number, maxPrice: number, extras?: CategoryMoneyExtras) => CategoryQuickFact[];
  faqs: (minPrice: number, maxPrice: number, extras?: CategoryMoneyExtras) => GuideFaq[];
};

function idrRange(minPrice: number, maxPrice: number): string {
  if (minPrice === maxPrice) return formatPrice(minPrice);
  return `${formatPrice(minPrice)}–${formatPrice(maxPrice)}`;
}

export function resolveCategoryPrices(
  products: { price: number }[],
  money?: CategoryMoneySeo,
): { minPrice: number; maxPrice: number } {
  const prices = products.map((product) => product.price).filter((price) => price > 0);
  return {
    minPrice: prices.length ? Math.min(...prices) : (money?.fallbackMinPrice ?? 0),
    maxPrice: prices.length ? Math.max(...prices) : (money?.fallbackMaxPrice ?? 0),
  };
}

/** Category-specific money SEO. Add a slug when that page is rotated into weekly QA. */
export const categoryMoneySeo: Partial<Record<ShopCategorySlug, CategoryMoneySeo>> = {
  "peralatan-bayi": {
    fallbackMinPrice: 22500,
    fallbackMaxPrice: 29500,
    dateModified: "2026-12-10",
    keywords: [
      "peralatan makan bayi",
      "saringan MPASI",
      "saringan MPASI stainless",
      "tisu bayi Paseo",
      "celemek silikon bayi",
      "perlengkapan bayi Bali",
      "peralatan MPASI Bali",
    ],
    clusterSlugs: [
      "panduan-mpasi-6-bulan",
      "toko-mpasi-bali",
      "perlengkapan-bayi-baru-lahir",
    ],
    title: (minPrice, maxPrice) =>
      `Peralatan Bayi Bali | Paseo & saringan ${idrRange(minPrice, maxPrice)}`,
    description: (minPrice, maxPrice, extras) =>
      `Beli tisu bayi Paseo ${formatPrice(extras?.paseoPrice ?? minPrice)} dan saringan MPASI Ceko ${formatPrice(extras?.saringanPrice ?? maxPrice)} di HiMoon Badung. Celemek Coconi & tisu basah Cussons cek Shopee. Ambil Abianbase/Mengwi atau kirim himoonbabykids.`,
    h1: (minPrice, maxPrice, extras) =>
      `Beli peralatan bayi di Bali: tisu Paseo ${formatPrice(extras?.paseoPrice ?? minPrice)} & saringan MPASI ${formatPrice(extras?.saringanPrice ?? maxPrice)}`,
    speakable: (minPrice, maxPrice, extras) =>
      `Kategori Peralatan Bayi di baby shop HiMoon Bali menampilkan item yang sama dengan etalase Shopee himoonbabykids. ${extras?.productCount ?? 0} item di halaman ini, ${extras?.pricedCount ?? 0} punya harga katalog. Harga situs: tisu bayi Paseo 130 sheets ${formatPrice(extras?.paseoPrice ?? minPrice)} dan saringan MPASI Ceko stainless ${formatPrice(extras?.saringanPrice ?? maxPrice)}. Celemek silikon Coconi dan tisu basah Cussons ada di grid dengan tombol Cek harga di Shopee — kami tidak menempel IDR sampai listing punya harga. Yang termasuk: produk original sesuai listing, bantuan pilih item via WhatsApp, opsi ambil di Jl. Cica - Abianbase No.11b, Abianbase, Mengwi, Kabupaten Badung, dan kirim Shopee ke Denpasar, Canggu, Kuta, Ubud, atau luar Bali. Tidak termasuk: botol susu, blender, steamer, nutrisi MPASI (itu kategori MPASI), dan ongkir. Etalase shop category Shopee untuk peralatan bisa tidak tampil; percayai kartu produk di halaman ini lalu checkout himoonbabykids. Pilih kartu, lalu tombol oranye Beli di Shopee. WhatsApp hanya untuk tanya stok toko Bali.`,
    facts: (minPrice, maxPrice, extras) => [
      {
        label: "Harga katalog",
        value: `Tisu Paseo ${formatPrice(extras?.paseoPrice ?? minPrice)}; saringan MPASI ${formatPrice(extras?.saringanPrice ?? maxPrice)} (${idrRange(minPrice, maxPrice)}). ${extras?.pricedCount ?? 0}/${extras?.productCount ?? 0} item punya harga situs; celemek Coconi & tisu Cussons cek Shopee.`,
      },
      {
        label: "Yang termasuk",
        value:
          "Tisu Paseo, saringan MPASI Ceko, listing celemek Coconi dan tisu basah Cussons. Bukan botol, blender, atau steamer. Nutrisi Bunda Elia ada di MPASI.",
      },
      {
        label: "Ambil vs kirim",
        value:
          "Ambil di Abianbase, Mengwi, Kab. Badung, atau kirim Shopee ke Denpasar, Canggu, Kuta, Ubud, luar Bali",
      },
      {
        label: "Venue",
        value:
          "HiMoon Mom, Baby & Kids Shop, Jl. Cica - Abianbase No.11b, Mengwi, Kabupaten Badung, Bali",
      },
    ],
    faqs: (minPrice, maxPrice, extras) => [
      {
        question: {
          id: "Apakah HiMoon jual peralatan bayi?",
          en: "Does HiMoon sell baby equipment?",
        },
        answer: {
          id: `Ya. Katalog /shop/peralatan-bayi menampilkan ${extras?.productCount ?? 0} item: tisu bayi Paseo ${formatPrice(extras?.paseoPrice ?? minPrice)}, saringan MPASI Ceko stainless ${formatPrice(extras?.saringanPrice ?? maxPrice)}, plus celemek Coconi dan tisu basah Cussons (harga live di Shopee). Bukan toko botol atau blender. Klik Beli di Shopee pada kartu untuk stok live.`,
          en: `Yes. /shop/peralatan-bayi lists ${extras?.productCount ?? 0} items: Paseo baby tissue at ${formatPrice(extras?.paseoPrice ?? minPrice)}, the Ceko stainless MPASI strainer at ${formatPrice(extras?.saringanPrice ?? maxPrice)}, plus Coconi bibs and Cussons wipes (live Shopee price). We are not a bottle or blender shop. Use Buy on Shopee on each card for live stock.`,
        },
      },
      {
        question: {
          id: "Berapa harga tisu Paseo dan saringan MPASI di HiMoon?",
          en: "How much are Paseo tissue and the MPASI strainer at HiMoon?",
        },
        answer: {
          id: `Harga katalog situs saat ini tisu Paseo ${formatPrice(extras?.paseoPrice ?? minPrice)} dan saringan MPASI Ceko ${formatPrice(extras?.saringanPrice ?? maxPrice)} (rentang ${idrRange(minPrice, maxPrice)}). Celemek Coconi dan tisu basah Cussons: cek harga di Shopee — kami tidak menulis IDR sampai listing berharga. Promo bisa berubah. Ongkir tidak termasuk.`,
          en: `Current on-site catalog is Paseo tissue ${formatPrice(extras?.paseoPrice ?? minPrice)} and the Ceko MPASI strainer ${formatPrice(extras?.saringanPrice ?? maxPrice)} (range ${idrRange(minPrice, maxPrice)}). Coconi bibs and Cussons wipes: check the Shopee price — we do not publish IDR until the listing is priced. Promos can change. Shipping is extra.`,
        },
      },
      {
        question: {
          id: "Ada botol susu, blender, atau steamer?",
          en: "Do you sell bottles, blenders, or steamers?",
        },
        answer: {
          id: "Botol susu, blender, dan steamer hanya kami jual jika listing Shopee himoonbabykids menampilkannya. Etalase kategori ini saat ini adalah tisu Paseo, saringan MPASI, celemek Coconi, dan tisu basah Cussons. Jangan percaya stok alat masak lain dari halaman ini jika kartu produknya tidak ada — percayai Shopee.",
          en: "Bottles, blenders, and steamers are only sold when the himoonbabykids Shopee listing shows them. This category currently lists Paseo tissue, the MPASI strainer, Coconi bibs, and Cussons wipes. Do not assume other cookware stock from this page if the product card is missing — trust Shopee.",
        },
      },
      {
        question: {
          id: "Ambil di toko atau kirim Shopee?",
          en: "Pickup or Shopee delivery?",
        },
        answer: {
          id: "Ambil di HiMoon, Jl. Cica - Abianbase No.11b, Abianbase, Mengwi, Kabupaten Badung, Bali. Kirim ke Denpasar, Canggu, Kuta, Ubud, atau luar Bali lewat checkout Shopee himoonbabykids agar ongkir live. WhatsApp hanya untuk tanya stok toko.",
          en: "Pick up at HiMoon, Jl. Cica - Abianbase No.11b, Abianbase, Mengwi, Badung Regency, Bali. Ship to Denpasar, Canggu, Kuta, Ubud, or outside Bali via Shopee himoonbabykids so shipping is live. WhatsApp is only for in-store stock questions.",
        },
      },
      {
        question: {
          id: "Bagaimana cara beli ke Shopee?",
          en: "How do I buy on Shopee?",
        },
        answer: {
          id: "Klik Beli di Shopee pada kartu produk, atau buka etalase himoonbabykids. WhatsApp hanya untuk tanya stok toko Bali.",
          en: "Use Buy on Shopee on each product card, or open the himoonbabykids shop. WhatsApp is for Bali in-store stock questions.",
        },
      },
      {
        question: {
          id: "Ada nutrisi MPASI di kategori peralatan?",
          en: "Is MPASI nutrition in this equipment category?",
        },
        answer: {
          id: `Tidak di grid peralatan. Bunda Elia BB Booster Rice katalog ${formatPrice(extras?.bundaEliaPrice ?? 55000)} ada di kategori MPASI. Buka /shop/mpasi, lalu Beli di Shopee.`,
          en: `Not on the equipment grid. Bunda Elia BB Booster Rice is catalogued at ${formatPrice(extras?.bundaEliaPrice ?? 55000)} in MPASI. Open /shop/mpasi, then Buy on Shopee.`,
        },
      },
    ],
  },
};
