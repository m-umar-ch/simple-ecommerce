import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowLeft, Check } from "lucide-react";
import { notFound } from "next/navigation";
import { Header } from "@/components/header";
import { getProductById, products } from "@/lib/products";
import AddToCardButton from "./AddToCardButton";
import { ProductImageGallery } from "./ProductImageGallery";

// Generate static params for all products
export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

// Generate metadata for SEO
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return {
      title: "Product Not Found | ValorTech",
      description: "The product you're looking for doesn't exist.",
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://valortech.com";
  const productUrl = `${siteUrl}/product/${product.id}`;
  const imageUrl = product.images[0]
    ? `${siteUrl}${product.images[0].src}`
    : `${siteUrl}/placeholder.svg`;

  return {
    title: `${product.name} | ValorTech - Premium Electronic Accessories`,
    description: `${product.description} Available in stock. Price: $${
      product.price
    }. ${product.specs.join(", ")}.`,
    keywords: [
      product.name,
      product.category,
      "electronics",
      "accessories",
      ...product.specs,
      "ValorTech",
    ],
    openGraph: {
      title: `${product.name} | ValorTech`,
      description: product.description,
      url: productUrl,
      siteName: "ValorTech",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: product.name,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | ValorTech`,
      description: product.description,
      images: [imageUrl],
    },
    alternates: {
      canonical: productUrl,
    },
    other: {
      "product:price:amount": product.price.toString(),
      "product:price:currency": "USD",
      "product:availability": product.stock > 0 ? "in stock" : "out of stock",
      "product:condition": "new",
      "product:retailer": "ValorTech",
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://valortech.com";
  const productUrl = `${siteUrl}/product/${product.id}`;
  const imageUrl = product.images[0]
    ? `${siteUrl}${product.images[0].src}`
    : `${siteUrl}/placeholder.svg`;

  // Structured data for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images.map((img) => `${siteUrl}${img.src}`),
    description: product.description,
    sku: product.id,
    brand: {
      "@type": "Brand",
      name: "ValorTech",
    },
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "USD",
      price: product.price,
      priceValidUntil: new Date(
        Date.now() + 365 * 24 * 60 * 60 * 1000
      ).toISOString(),
      availability:
        product.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.5",
      reviewCount: "127",
    },
    category: product.category,
    additionalProperty: product.specs.map((spec) => ({
      "@type": "PropertyValue",
      name: "Feature",
      value: spec,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="min-h-screen bg-background">
        <Header />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> Back to shop
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Product Image Gallery */}
            <div className="lg:col-span-2">
              <ProductImageGallery
                images={product.images}
                productName={product.name}
              />
            </div>

            {/* Product Details */}
            <div className="lg:col-span-3 space-y-8">
              {/* Basic Info */}
              <div>
                <p className="text-sm text-muted-foreground mb-2">
                  {product.category}
                </p>
                <h1 className="text-4xl font-bold text-foreground mb-4">
                  {product.name}
                </h1>
                <p className="text-3xl font-bold text-primary mb-6">
                  ${product.price}
                </p>
                <p className="text-lg text-foreground mb-6 leading-relaxed">
                  {product.description}
                </p>
                <p className="text-sm text-muted-foreground">
                  {product.stock > 0 ? (
                    <span className="text-green-600 font-medium">
                      ✓ {product.stock} in stock
                    </span>
                  ) : (
                    <span className="text-destructive font-medium">
                      Out of stock
                    </span>
                  )}
                </p>
              </div>

              {/* Features */}
              <div className="border-t border-border pt-6">
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Key Features
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {product.specs.map((spec, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-foreground"
                    >
                      <Check className="w-5 h-5 text-accent flex-shrink-0" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Add to Cart */}
              <div className="border-t border-border pt-6">
                <AddToCardButton product={product} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
