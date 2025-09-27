"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/header";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "../components/ui/skeleton";
import * as productsModule from "../data/products";
import { ProductCard, toSlug } from "@/components/product-card";
import Link from "next/link";

function normalizeProducts(raw) {
  const arr = raw?.default || raw?.products || raw;
  if (!Array.isArray(arr)) return [];
  return arr.map((p, idx) => ({
    id: String(p.id ?? idx + 1),
    name: p.name ?? p.title ?? "Product",
    price: Number(p.price ?? 0),
    rating: p.rating ?? 4.5,
    image: p.image ?? p.imageUrl ?? null,
    description: p.description ?? "",
    origin: p.origin,
    slug: toSlug(p.name ?? p.title ?? `product-${idx + 1}`),
  }));
}

export default function Page() {
  const [loading, setLoading] = useState(true);

  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("q") || "";

  const products = useMemo(() => normalizeProducts(productsModule), []);

  const filteredProducts = useMemo(() => {
    if (!searchQuery) {
      return products;
    }
    const lowerCaseQuery = searchQuery.toLowerCase();
    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(lowerCaseQuery) ||
        (product.description &&
          product.description.toLowerCase().includes(lowerCaseQuery))
    );
  }, [searchQuery, products]);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <main>
      <Header />

      <section aria-label="Hero" className="bg-amber-50">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
          <div className="grid items-center gap-6 md:grid-cols-2">
            <div>
              <h1 className="text-pretty text-3xl font-semibold leading-tight text-amber-800 md:text-4xl">
                Authentic Flavors, Delivered.
              </h1>
              <p className="mt-3 max-w-prose text-balance text-muted-foreground">
                Small-batch spices and blends sourced from trusted farms. Fresh,
                fragrant, and traceable—delivered to your kitchen.
              </p>
            </div>
            <Card className="border-amber-100">
              <CardContent className="p-0">
                <img
                  src="/assorted-spices-flatlay.png"
                  alt="Assorted spices flatlay"
                  className="h-full w-full rounded-md object-cover"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section aria-label="Products list" className="py-10">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-pretty text-2xl font-semibold">
            {searchQuery
              ? `Search Results for "${searchQuery}"`
              : "Our Bestsellers"}
          </h2>

          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {loading && !searchQuery
              ? Array.from({ length: 8 }).map((_, i) => (
                  <Card key={i} className="h-full">
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <Skeleton className="h-40 w-full rounded-md" />
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                        <div className="flex gap-2 pt-2">
                          <Skeleton className="h-9 w-full" />
                          <Skeleton className="h-9 w-full" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              : filteredProducts.map(
                  (
                    p,
                    i
                  ) => (
                    <ProductCard
                      key={p.id ?? i}
                      product={{
                        id: String(p.id),
                        name: p.name,
                        price: Number(p.price),
                        rating: p.rating,
                        image: p.image,
                        slug: p.slug,
                        description: p.description,
                        origin: p.origin,
                      }}
                    />
                  )
                )}
          </div>

          {filteredProducts.length === 0 && searchQuery && (
            <p className="text-muted-foreground mt-4">
              No products found for "{searchQuery}".
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
