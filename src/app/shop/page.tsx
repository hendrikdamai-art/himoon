import type { Metadata } from "next";
import { cache } from "react";
import { ShopPageClient } from "./shop-page-client";
import { getProducts } from "@/lib/catalog";
import { JsonLdScript } from "@/components/seo/json-ld-script";
import {
  ShopFaqBlock,
  ShopGuideLinks,
  ShopInclusions,
  ShopMoneyIntro,
} from "@/components/shop-money-content";
import {
  aggregateOfferSchema,
  breadcrumbSchema,
  faqSchema,
  productSchema,
  webPageSchema,
} from "@/lib/seo/schema";
import { getMoneyPageFaqs } from "@/lib/seo/keywords";
import { PRICE_RANGE_IDR, SITE_CONTENT_UPDATED } from "@/lib/seo/constants";
import { buildIndonesiaPageMetadata } from "@/lib/seo/indonesia";
import { formatPrice } from "@/lib/utils";

/** Featured priced SKUs for Offer JSON-LD. Placeholders keep shop URLs. */
const FEATURED_ITEM_IDS = [100018, 100010, 48013199704, 100002] as const;

const getShopCatalog = cache(async () => {
  const products = await getProducts();
  const priced = products.filter((product) => product.price > 0);
  const minPrice = priced.length ? Math.min(...priced.map((p) => p.price)) : PRICE_RANGE_IDR.min;
  const maxPrice = priced.length ? Math.max(...priced.map((p) => p.price)) : PRICE_RANGE_IDR.max;
  const featured = FEATURED_ITEM_IDS.map((itemId) =>
    priced.find((product) => product.itemId === itemId),
  ).filter((product): product is NonNullable<typeof product> => Boolean(product));
  return { products, priced, minPrice, maxPrice, featured };
});

function shopCopy(minPrice: number, maxPrice: number) {
  const range = `${formatPrice(minPrice)}–${formatPrice(maxPrice)}`;
  return {
    title: `Baby Shop Bali | Perlengkapan Bayi ${range}`,
    description: `Baby shop Bali di Badung. MPASI Bunda Elia, popok MamyPoko, Makuku sesuai stok, sunscreen Moell. Harga ${range}. Ambil di Abianbase, Mengwi, Kab. Badung atau kirim Shopee himoonbabykids.`,
  };
}

export async function generateMetadata(): Promise<Metadata> {
  const { minPrice, maxPrice } = await getShopCatalog();
  const { title, description } = shopCopy(minPrice, maxPrice);

  return {
    ...buildIndonesiaPageMetadata({
      title,
      description,
      path: "/shop",
      keywords: [
        "Baby Shop",
        "Baby Shop Bali",
        "toko perlengkapan bayi Bali",
        "toko bayi Bali",
        "beli perlengkapan bayi online",
        "perlengkapan bayi Shopee",
      ],
    }),
    title: {
      absolute: title,
    },
  };
}

export const revalidate = 3600;

export default async function ShopPage() {
  const { products, priced, minPrice, maxPrice, featured } = await getShopCatalog();
  const { title, description } = shopCopy(minPrice, maxPrice);
  const faqs = getMoneyPageFaqs(minPrice, maxPrice);

  return (
    <div className="bg-himoon-cream">
      <JsonLdScript
        data={webPageSchema({
          path: "/shop",
          name: title,
          description,
          dateModified: SITE_CONTENT_UPDATED,
        })}
      />
      <JsonLdScript data={faqSchema(faqs)} />
      <JsonLdScript
        data={aggregateOfferSchema({
          path: "/shop",
          name: title,
          description,
          lowPrice: minPrice,
          highPrice: maxPrice,
          offerCount: priced.length,
        })}
      />
      {featured.map((product) => (
        <JsonLdScript key={product.id} data={productSchema(product)} />
      ))}
      <JsonLdScript
        data={breadcrumbSchema([
          { name: "Beranda", path: "/" },
          { name: "Belanja perlengkapan bayi", path: "/shop" },
        ])}
      />
      <ShopMoneyIntro
        productCount={products.length}
        minPrice={minPrice}
        maxPrice={maxPrice}
      />
      <ShopInclusions />
      <ShopPageClient products={products} hideHeading />
      <ShopGuideLinks />
      <ShopFaqBlock minPrice={minPrice} maxPrice={maxPrice} />
    </div>
  );
}
