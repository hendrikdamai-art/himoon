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
  beemeLipPrice?: number;
  nourishingBalmPrice?: number;
  moellPrice?: number;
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
  "perawatan-bibir": {
    fallbackMinPrice: 70000,
    fallbackMaxPrice: 70000,
    dateModified: "2026-12-17",
    keywords: [
      "lip balm bayi",
      "perawatan bibir bayi",
      "pelembap bibir anak",
      "Beeme Honey Lollipop Balm",
      "lip balm bayi Bali",
      "treatment bibir bayi",
    ],
    clusterSlugs: [
      "perawatan-kulit-bayi-sensitif",
      "perlengkapan-bayi-baru-lahir",
      "beli-sunscreen-bayi",
    ],
    title: (minPrice, maxPrice, extras) =>
      `Perawatan Bibir Bayi Bali | Beeme ${formatPrice(extras?.beemeLipPrice ?? minPrice)}`,
    description: (minPrice, maxPrice, extras) =>
      `Beli pelembap bibir bayi Beeme Honey Lollipop Balm ${formatPrice(extras?.beemeLipPrice ?? minPrice)} di HiMoon Abianbase/Mengwi, Kab. Badung. Ambil di toko atau kirim Shopee himoonbabykids. Balm tubuh Beeme ada di Perawatan Kulit Bayi.`,
    h1: (minPrice, maxPrice, extras) =>
      `Beli perawatan bibir bayi di Bali: Beeme Honey Lollipop Balm ${formatPrice(extras?.beemeLipPrice ?? minPrice)}`,
    speakable: (minPrice, maxPrice, extras) =>
      `Kategori Perawatan Bibir di baby shop HiMoon Bali menampilkan item yang sama dengan etalase Treatment Bibir Shopee himoonbabykids (1 listing). ${extras?.productCount ?? 0} item di halaman ini, ${extras?.pricedCount ?? 0} punya harga katalog. Harga situs: Beeme Honey Lollipop Balm ${formatPrice(extras?.beemeLipPrice ?? minPrice)} (rentang ${idrRange(minPrice, maxPrice)}). Yang termasuk: pelembap bibir original sesuai listing, bantuan pilih via WhatsApp, opsi ambil di Jl. Cica - Abianbase No.11b, Abianbase, Mengwi, Kabupaten Badung, dan kirim Shopee ke Denpasar, Canggu, Kuta, Ubud, atau luar Bali. Label Beeme menyebut pemakaian 6 bulan+; ikuti kemasan, kami bukan klinik. Balm tubuh Beeme Nourishing ${formatPrice(extras?.nourishingBalmPrice ?? 81000)} dan sunscreen Moell ${formatPrice(extras?.moellPrice ?? 79000)} bukan kategori ini — lihat Perawatan Kulit Bayi. Lip balm merek lain hanya kami sebut jika listing Shopee menampilkannya. Ongkir tidak termasuk. Pilih kartu, lalu tombol oranye Beli di Shopee. WhatsApp hanya untuk tanya stok toko Bali.`,
    facts: (minPrice, maxPrice, extras) => [
      {
        label: "Harga katalog",
        value: `Beeme Honey Lollipop Balm ${formatPrice(extras?.beemeLipPrice ?? minPrice)} (${idrRange(minPrice, maxPrice)}). ${extras?.pricedCount ?? 0}/${extras?.productCount ?? 0} item punya harga situs; merek bibir lain cek Shopee.`,
      },
      {
        label: "Yang termasuk",
        value:
          "Pelembap bibir Beeme Honey Lollipop Balm original sesuai listing. Bukan balm tubuh Beeme Nourishing, sunscreen, atau merek bibir lain. Bantuan pilih via WhatsApp.",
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
          id: "Apakah HiMoon jual perawatan bibir bayi?",
          en: "Does HiMoon sell baby lip care?",
        },
        answer: {
          id: `Ya. Katalog /shop/perawatan-bibir menampilkan ${extras?.productCount ?? 0} item: Beeme Honey Lollipop Balm ${formatPrice(extras?.beemeLipPrice ?? minPrice)}, mengikuti etalase Treatment Bibir Shopee himoonbabykids (1 listing). Bukan toko lip balm banyak merek. Klik Beli di Shopee pada kartu untuk stok live.`,
          en: `Yes. /shop/perawatan-bibir lists ${extras?.productCount ?? 0} item: Beeme Honey Lollipop Balm at ${formatPrice(extras?.beemeLipPrice ?? minPrice)}, matching the himoonbabykids Shopee Treatment Bibir tab (1 listing). We are not a multi-brand lip shop. Use Buy on Shopee on the card for live stock.`,
        },
      },
      {
        question: {
          id: "Berapa harga Beeme Honey Lollipop Balm di HiMoon?",
          en: "How much is Beeme Honey Lollipop Balm at HiMoon?",
        },
        answer: {
          id: `Harga katalog situs saat ini Beeme Honey Lollipop Balm ${formatPrice(extras?.beemeLipPrice ?? minPrice)} (rentang ${idrRange(minPrice, maxPrice)}). Promo bisa berubah. Ongkir tidak termasuk — dihitung Shopee saat checkout.`,
          en: `Current on-site catalog is Beeme Honey Lollipop Balm ${formatPrice(extras?.beemeLipPrice ?? minPrice)} (range ${idrRange(minPrice, maxPrice)}). Promos can change. Shipping is extra and calculated at Shopee checkout.`,
        },
      },
      {
        question: {
          id: "Beeme Nourishing Balm termasuk perawatan bibir?",
          en: "Is Beeme Nourishing Balm lip care?",
        },
        answer: {
          id: `Tidak. Beeme Nourishing Balm ${formatPrice(extras?.nourishingBalmPrice ?? 81000)} adalah balm tubuh/pelembap di kategori Perawatan Kulit Bayi, bersama sunscreen Moell ${formatPrice(extras?.moellPrice ?? 79000)}. Kategori ini hanya pelembap bibir — saat ini Beeme Honey Lollipop Balm. Lip balm merek lain hanya jika listing Shopee ada.`,
          en: `No. Beeme Nourishing Balm ${formatPrice(extras?.nourishingBalmPrice ?? 81000)} is a body/skin balm in Baby Skincare, with Moell sunscreen ${formatPrice(extras?.moellPrice ?? 79000)}. This category is lip care only — currently Beeme Honey Lollipop Balm. Other lip balm brands only if Shopee lists them.`,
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
          id: "Klik Beli di Shopee pada kartu produk, atau buka etalase Treatment Bibir himoonbabykids. WhatsApp hanya untuk tanya stok toko Bali.",
          en: "Use Buy on Shopee on each product card, or open the himoonbabykids Treatment Bibir shop tab. WhatsApp is for Bali in-store stock questions.",
        },
      },
    ],
  },
};
