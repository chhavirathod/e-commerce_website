//frontend\app\product\[slug]\page.jsx

"use client"

import { useParams } from "next/navigation"
import products from "@/data/products"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useCart } from "@/lib/store"

export default function ProductDetailPage() {
  const params = useParams()
  const add = useCart((s) => s.add)

  const product = products.find((p) => p.slug === params.slug)
  if (!product) {
    // plain notFound() does not work on client components; render fallback
    return (
      <main className="mx-auto max-w-3xl px-4 py-12">
        <p className="text-muted-foreground">Product not found.</p>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <Card className="overflow-hidden">
          <CardContent className="p-0">
            <img src={product.image || "/placeholder.svg"} alt={product.name} className="h-full w-full object-cover" />
          </CardContent>
        </Card>
        <div>
          <h1 className="text-2xl font-semibold">{product.name}</h1>
          <p className="mt-2 text-muted-foreground">A premium selection sourced from trusted growers.</p>
          <p className="mt-4 text-xl font-medium">${product.price.toFixed(2)}</p>
          <div className="mt-6">
            <Button onClick={() => add(product, 1)}>Add to Cart</Button>
          </div>
        </div>
      </div>
    </main>
  )
}
