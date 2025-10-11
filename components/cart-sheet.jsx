//frontend\components\cart-sheet.jsx

"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Minus, Plus, Trash } from "lucide-react";
import { useStore } from "@/lib/store";

export function CartSheetContent() {
  const { items, increment, decrement, removeItem } = useStore();

  const count = items.reduce(
    (sum, item) => sum + parseInt(item.quantity || 0),
    0
  );
  const subtotal = items.reduce((sum, item) => {
    return sum + parseFloat(item.price || 0) * parseInt(item.quantity || 0);
  }, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  if (!items.length) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
        <p className="text-muted-foreground">Your cart is empty</p>
        <Button asChild className="bg-amber-700 hover:bg-amber-800">
          <Link href="/">Start shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <ul className="flex-1 space-y-3 overflow-y-auto py-4 pr-1">
        {items.map((item) => {
          const imgSrc =
            item.image ||
            `/placeholder.svg?height=80&width=80&query=spice%20jar%20thumbnail`;
          return (
            <li key={item.id} className="flex items-center gap-3">
              <div className="relative h-16 w-16 overflow-hidden rounded-md border">
                <Image
                  src={imgSrc || "/placeholder.svg"}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <Link
                  href={`/product/${item.slug}`}
                  className="line-clamp-1 font-medium"
                >
                  {item.name}
                </Link>
                <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="inline-flex items-center rounded-md border">
                    <button
                      aria-label="Decrease quantity"
                      className="px-2 py-1 hover:bg-muted"
                      onClick={() => decrement(item.id)}
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="px-2">{item.quantity}</span>
                    <button
                      aria-label="Increase quantity"
                      className="px-2 py-1 hover:bg-muted"
                      onClick={() => increment(item.id)}
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <span className="tabular-nums">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              </div>
              <button
                aria-label="Remove product"
                className="rounded-md p-2 text-muted-foreground hover:bg-muted"
                onClick={() => removeItem(item.id)}
              >
                <Trash className="h-4 w-4" />
              </button>
            </li>
          );
        })}
      </ul>
      <Separator />
      <div className="space-y-3 py-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Subtotal</span>
          <span className="text-base font-semibold tabular-nums">
            ${subtotal.toFixed(2)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Tax (8%)</span>
          <span className="text-base tabular-nums">${tax.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between border-t pt-2">
          <span className="text-base font-semibold">Total</span>
          <span className="text-lg font-bold tabular-nums">
            ${total.toFixed(2)}
          </span>
        </div>
        <Button asChild className="w-full bg-amber-700 hover:bg-amber-800">
          <Link href="/checkout">Proceed to checkout</Link>
        </Button>
        <Button
          variant="outline"
          asChild
          className="w-full bg-transparent"
          onClick={() => {
            useStore.getState().saveCart();
          }}
        >
          <Link href="/cart">View full cart</Link>
        </Button>
      </div>
    </div>
  );
}
