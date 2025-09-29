"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Star } from "lucide-react";
import { useStore } from "@/lib/store";
import { useToast } from "@/hooks/use-toast";

// plain JS helper
export function toSlug(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function ProductCard({ product }) {
  const addItem = useStore((s) => s.addItem);
  const { toast } = useToast();

  const onAdd = () => {
    addItem(
      {
        id: product.id,
        name: product.name,
        price: Number(product.price),
        image: product.image,
        slug: product.slug,
      },
      1
    );
    toast({
      title: "Added to cart",
      description: `${product.name} was added to your cart.`,
    });
  };

  const imgSrc =
    product.image ||
    `/placeholder.svg?height=240&width=240&query=spices%20product%20photo`;

  return (
    <Card className="flex h-full flex-col">
      <CardHeader className="pb-2">
        <CardTitle className="text-pretty text-base">{product.name}</CardTitle>
      </CardHeader>
      <CardContent className="flex-1">
        <Link
          href={`/product/${product.slug}`}
          aria-label={`View ${product.name}`}
        >
          <div className="relative aspect-square w-full overflow-hidden rounded-md border">
            <Image
              src={imgSrc || "/placeholder.svg"}
              alt={product.name}
              fill
              priority
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>
        </Link>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm font-medium text-amber-700">
            ${Number(product.price).toFixed(2)}
          </span>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
            <span>{product.rating ?? 4.5}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex gap-2 lg:flex-col">
        <Button
          className="flex-1 bg-amber-700 hover:bg-amber-800 lg:w-full"
          onClick={onAdd}
        >
          Add to cart
        </Button>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="lg:w-full">
              Quick view
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>{product.name}</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="relative aspect-square w-full overflow-hidden rounded-md border">
                <Image
                  src={imgSrc || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  {product.description}
                </p>
                <p className="text-sm">Origin: {product.origin || "Unknown"}</p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  );
}
