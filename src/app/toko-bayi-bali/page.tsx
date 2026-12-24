import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { getProducts } from "@/lib/catalog";
import { getGuide } from "@/lib/seo/guides";
import { JsonLdScript } from "@/components/seo/json-ld-script";
import { SpeakableAnswer } from "@/components/seo/speakable-answer";
import { FaqSection } from "@/components/seo/faq-section";
import { ShopCta, ShopeeCta } from "@/components/seo/cta";
import { Breadcrumb } from "@/components/seo/breadcrumb";
import { GoogleMapEmbed } from "@/components/google-map-embed";
import { RelatedGuides } from "@/components/seo/related-guides";
import { ProductCard } from "@/components/product-card";
import { CategoryQuickFacts } from "@/components/shop-money-content";
import {
  aggregateOfferSchema,
  breadcrumbSchema,
  faqSchema,
  productSchema,
  webPageSchema,
} from "@/lib/seo/schema";
import { PRICE_RANGE_IDR } from "@/lib/seo/constants";
import { buildIndonesiaPageMetadata } from "@/lib/seo/indonesia";
import { formatPrice } from "@/lib/utils";
import type { BlogPost, Product } from "@/types/catalog";

const PAGE_MODIFIED = "2026-12-24";

const CLUSTER_SLUGS = [
  "perlengkapan-bayi-baru-lahir",
  "toko-mpasi-bali",
  "beli-sunscreen-bayi",
  "tips-memilih-popok-bayi",
] as const;

const FEATURED_MATCHERS = [
  /PASEO Baby Tissue/i,
  /Bunda Elia BB Booster Rice/i,
  /Moell Physical Sunscreen/i,
  /MamyPoko Royal Soft/i,
];

function resolvePrices(products: Product[]) {
  const prices = products.map((product) => product.price).filter((price) => price > 0);
  return {
    minPrice: prices.length ? Math.min(...prices) : PRICE_RANGE_IDR.min,
    maxPrice: prices.length ? Math.max(...prices) : PRICE_RANGE_IDR.max,
    pricedCount: prices.length,
  };
}

function pickFeaturedStoreProducts(products: Product[]): Product[] {
  const picks: Product[] = [];
  for (const matcher of FEATURED_MATCHERS) {
    const found = products.find((product) => matcher.test(product.name) && product.price > 0);
    if (found && !picks.some((item) => item.id === found.id)) {
      picks.push(found);
    }
  }
  return picks;
}

function findPrice(products: Product[], pattern: RegExp, fallback: number) {
  const match = products.find((product) => pattern.test(product.name) && product.price > 0);
  return match?.price ?? fallback;
}

function idrRange(minPrice: number, maxPrice: number) {
  if (minPrice === maxPrice) return formatPrice(minPrice);
  return `${formatPrice(minPrice)}–${formatPrice(maxPrice)}`;
}

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const products = await getProducts();
  const { minPrice, maxPrice } = resolvePrices(products);
  const range = idrRange(minPrice, maxPrice);
  const title = `Toko Bayi Bali di Badung | ${range}`;
  const description = `Toko bayi Bali HiMoon di ${siteConfig.location.id}. Katalog ${range}: MPASI, popok, skincare. Ambil di Abianbase/Mengwi atau kirim Shopee himoonbabykids. Bukan mall Denpasar.`;

  return {
    ...buildIndonesiaPageMetadata({
      title,
      description,
      path: "/toko-bayi-bali",
      keywords: [
        "toko bayi Bali",
        "toko bayi Badung",
        "Baby Shop Bali",
        "toko perlengkapan bayi Bali",
        "HiMoon Abianbase Mengwi",
        "ambil toko atau kirim Shopee",
      ],
    }),
    title: { absolute: title },
  };
}

export default async function TokoBayiBaliPage() {
  const products = await getProducts();
  const { minPrice, maxPrice, pricedCount } = resolvePrices(products);
  const range = idrRange(minPrice, maxPrice);
  const featured = pickFeaturedStoreProducts(products);
  const clusterGuides = CLUSTER_SLUGS.map((slug) => getGuide(slug)).filter(
    (guide): guide is BlogPost => Boolean(guide),
  );

  const paseoPrice = findPrice(products, /PASEO Baby Tissue/i, 22500);
  const eliaPrice = findPrice(products, /Bunda Elia BB Booster Rice/i, 55000);
  const moellPrice = findPrice(products, /Moell Physical Sunscreen/i, 79000);
  const popokPrice = findPrice(products, /MamyPoko Royal Soft/i, 123000);

  const heading = `Toko bayi Bali di Badung: katalog ${range}, ambil atau kirim Shopee`;
  const description = `Toko bayi Bali HiMoon di ${siteConfig.location.id}. Katalog ${range}: MPASI, popok, skincare. Ambil di Abianbase/Mengwi atau kirim Shopee himoonbabykids. Bukan mall Denpasar.`;

  const facts = [
    {
      label: "Harga katalog",
      value: `${range} mengikuti Shopee himoonbabykids (${pricedCount} item bersharga). Tisu Paseo ${formatPrice(paseoPrice)} sampai MamyPoko Royal Soft ${formatPrice(popokPrice)}.`,
    },
    {
      label: "Yang termasuk",
      value: `Produk original sesuai listing: tisu Paseo ${formatPrice(paseoPrice)}, MPASI Bunda Elia ${formatPrice(eliaPrice)}, sunscreen Moell ${formatPrice(moellPrice)}, popok MamyPoko ${formatPrice(popokPrice)}. Bantuan pilih via WhatsApp. Bukan stroller/fashion kecuali ada di Shopee.`,
    },
    {
      label: "Ambil vs kirim",
      value:
        "Ambil di Abianbase, Mengwi, Kab. Badung. Kirim Shopee ke Denpasar, Canggu, Kuta, Ubud, atau luar Bali. Ongkir dihitung di checkout.",
    },
    {
      label: "Venue",
      value:
        "HiMoon Mom, Baby & Kids Shop, Jl. Cica - Abianbase No.11b, Abianbase, Mengwi, Kabupaten Badung, Bali 80351",
    },
  ];

  const faqs = [
    {
      question: { id: "Di mana alamat toko bayi Bali HiMoon?", en: "Address?" },
      answer: {
        id: `${siteConfig.location.id}. Pin Google Maps ada di halaman ini dan di /contact. Bukan mall Denpasar.`,
        en: `${siteConfig.location.en}. The Google Maps pin is on this page and /contact. Not a Denpasar mall.`,
      },
    },
    {
      question: { id: "Berapa harga di toko bayi Bali HiMoon?", en: "Prices?" },
      answer: {
        id: `Katalog situs mengikuti Shopee himoonbabykids, saat ini ${range}. Contoh live: tisu Paseo ${formatPrice(paseoPrice)}, Bunda Elia BB Booster Rice ${formatPrice(eliaPrice)}, sunscreen Moell ${formatPrice(moellPrice)}, MamyPoko Royal Soft ${formatPrice(popokPrice)}. Ongkir tidak termasuk — dihitung Shopee saat checkout.`,
        en: `On-site catalog follows Shopee himoonbabykids, currently ${range}. Live examples: Paseo tissue ${formatPrice(paseoPrice)}, Bunda Elia ${formatPrice(eliaPrice)}, Moell sunscreen ${formatPrice(moellPrice)}, MamyPoko Royal Soft ${formatPrice(popokPrice)}. Shipping is extra at Shopee checkout.`,
      },
    },
    {
      question: { id: "Lebih cepat ambil di toko atau kirim Shopee?", en: "Pickup or Shopee?" },
      answer: {
        id: "Ambil di toko jika Anda di Badung dan ingin lihat kemasan. Kirim Shopee jika butuh stok live, ongkir, dan pengiriman ke Denpasar atau luar Bali. WhatsApp hanya untuk tanya stok fisik; checkout lewat tombol Beli di Shopee.",
        en: "Pickup if you are in Badung and want to see items. Shopee if you need live stock, shipping, and delivery to Denpasar or beyond Bali. WhatsApp is for in-store stock questions; checkout with Buy on Shopee.",
      },
    },
    {
      question: {
        id: "Apa yang termasuk jika belanja di toko bayi Bali HiMoon?",
        en: "What is included?",
      },
      answer: {
        id: `Termasuk produk original sesuai listing (${range}), bantuan pilih via WhatsApp, opsi ambil di Abianbase/Mengwi, dan checkout Shopee himoonbabykids. Tidak termasuk klaim medis, stroller, jam buka yang belum dikonfirmasi, atau ongkir (dihitung Shopee).`,
        en: `Included: authentic listed products (${range}), WhatsApp help, Abianbase/Mengwi pickup, and Shopee checkout. Not included: medical claims, strollers, unverified hours, or shipping (Shopee calculates it).`,
      },
    },
    {
      question: { id: "Apakah buka untuk ibu hamil?", en: "Open for pregnant shoppers?" },
      answer: {
        id: "Ya. Katalog kami untuk ibu hamil, new mom, dan keluarga yang mencari perlengkapan bayi. Money page katalog tetap /shop.",
        en: "Yes. The catalog is for pregnant shoppers, new moms, and anyone buying baby essentials. The catalog money page remains /shop.",
      },
    },
    {
      question: { id: "Jam buka toko bayi Bali?", en: "Hours?" },
      answer: {
        id: "Kami tidak mencantumkan jam yang belum dikonfirmasi. Chat WhatsApp atau cek Google Maps sebelum datang.",
        en: "We do not publish unverified hours. WhatsApp or check Google Maps before visiting.",
      },
    },
  ];

  const speakable = `Toko bayi Bali HiMoon Mom, Baby & Kids Shop ada di ${siteConfig.location.id} — Abianbase, Mengwi, Kabupaten Badung, bukan mall Denpasar. Harga katalog mengikuti Shopee himoonbabykids, saat ini ${range} dari ${pricedCount} item bersharga: tisu Paseo ${formatPrice(paseoPrice)} sampai popok MamyPoko Royal Soft ${formatPrice(popokPrice)}. Yang termasuk: produk original sesuai listing seperti MPASI Bunda Elia BB Booster Rice ${formatPrice(eliaPrice)} dan sunscreen Moell ${formatPrice(moellPrice)}, bantuan pilih via WhatsApp, opsi ambil di toko Badung, dan kirim Shopee ke Denpasar, Canggu, Kuta, Ubud, atau luar Bali. Kunjungi toko jika ingin lihat kemasan; checkout Shopee jika butuh stok live dan ongkir. Jam buka tidak kami tebak di situs; cek Google Maps atau WhatsApp sebelum datang. Halaman belanja utama tetap /shop. Ini toko ritel, bukan klinik bayi. Baby shop besar di Denpasar sering jual stroller; HiMoon fokus etalase terkurasi plus checkout Shopee. WhatsApp hanya untuk tanya stok.`;

  return (
    <div className="bg-himoon-cream py-12 md:py-16">
      <JsonLdScript
        data={webPageSchema({
          path: "/toko-bayi-bali",
          name: heading,
          description,
          dateModified: PAGE_MODIFIED,
        })}
      />
      {pricedCount > 0 ? (
        <JsonLdScript
          data={aggregateOfferSchema({
            path: "/toko-bayi-bali",
            name: heading,
            description,
            lowPrice: minPrice,
            highPrice: maxPrice,
            offerCount: pricedCount,
          })}
        />
      ) : null}
      {featured.map((product) => (
        <JsonLdScript key={product.id} data={productSchema(product)} />
      ))}
      <JsonLdScript data={faqSchema(faqs)} />
      <JsonLdScript
        data={breadcrumbSchema([
          { name: "Beranda", path: "/" },
          { name: "Toko bayi Bali", path: "/toko-bayi-bali" },
        ])}
      />
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        <Breadcrumb
          items={[
            { name: "Beranda", href: "/" },
            { name: "Toko bayi Bali" },
          ]}
        />
        <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-himoon-yellow">
          Toko bayi Bali · Abianbase / Mengwi · Shopee himoonbabykids
        </p>
        <h1 className="mt-2 text-4xl font-extrabold text-himoon-blue">{heading}</h1>
        <CategoryQuickFacts facts={facts} />
        <SpeakableAnswer id="toko-bayi-bali-answer" className="mt-6">
          <p>{speakable}</p>
        </SpeakableAnswer>
        <div className="mt-6 flex flex-wrap gap-3">
          <ShopeeCta label="Beli di Shopee himoonbabykids" />
          <ShopCta href="/shop" label="Lihat katalog HiMoon" />
          <ShopCta href="/contact" label="Tanya stok WhatsApp / Maps" />
        </div>
        <div className="mt-8">
          <GoogleMapEmbed />
        </div>
        {featured.length > 0 ? (
          <section className="mt-10">
            <h2 className="text-2xl font-bold text-himoon-blue">
              Beli di Shopee — contoh harga live
            </h2>
            <p className="mt-2 text-sm text-himoon-muted">
              Tombol oranye ke Shopee himoonbabykids. WhatsApp hanya untuk tanya stok toko Badung.
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        ) : null}
        <section className="mt-10 space-y-4 text-himoon-muted">
          <h2 className="text-2xl font-bold text-himoon-blue">Siapa yang cocok ke toko fisik</h2>
          <p>
            Ibu di Badung yang ingin pegang kemasan sunscreen Moell, cek ukuran popok, atau tanya
            stok MPASI Bunda Elia. Bawa daftar dari{" "}
            <Link
              href="/blog/perlengkapan-bayi-baru-lahir"
              className="font-semibold text-himoon-blue underline"
            >
              Perlengkapan Bayi Baru Lahir: Daftar Belanja + Harga di Bali
            </Link>
            , bandingkan popok di{" "}
            <Link
              href="/blog/tips-memilih-popok-bayi"
              className="font-semibold text-himoon-blue underline"
            >
              Tips Memilih Popok Bayi: Ukuran, Kulit, dan Stok HiMoon
            </Link>
            , atau cek{" "}
            <Link
              href="/blog/beli-sunscreen-bayi"
              className="font-semibold text-himoon-blue underline"
            >
              Beli Sunscreen Bayi di Bali: Moell, Harga, dan Cara Order Shopee
            </Link>
            .
          </p>
          <h2 className="text-2xl font-bold text-himoon-blue">Siapa yang lebih cocok Shopee</h2>
          <p>
            Orang tua di Denpasar, Canggu, Kuta, Sanur, Ubud, atau luar Bali. Checkout{" "}
            <a
              href={siteConfig.shopeeShopUrl}
              className="font-semibold text-himoon-blue underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              himoonbabykids
            </a>{" "}
            agar kurir dan promo mengikuti platform. Nutrisi MPASI ada di panduan{" "}
            <Link href="/blog/toko-mpasi-bali" className="font-semibold text-himoon-blue underline">
              Toko MPASI Bali: Bunda Elia, Peralatan, dan Order Shopee HiMoon
            </Link>
            .
          </p>
        </section>
        <nav className="mt-10" aria-label="Panduan cluster toko bayi Bali">
          <p className="text-sm font-bold text-himoon-blue">Panduan cluster toko bayi Bali</p>
          <ul className="mt-3 flex flex-wrap gap-3 text-sm">
            {clusterGuides.map((guide) => (
              <li key={guide.slug}>
                <Link
                  href={`/blog/${guide.slug}`}
                  className="font-semibold text-himoon-blue underline decoration-himoon-yellow/70 underline-offset-2"
                >
                  {guide.title.id}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <RelatedGuides guides={clusterGuides} />
        <FaqSection title="FAQ toko bayi Bali" faqs={faqs} />
      </div>
    </div>
  );
}
