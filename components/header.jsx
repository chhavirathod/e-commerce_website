"use client"

import Link from "next/link"
import { Search, ShoppingCart, User, Menu } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useStore } from "@/lib/store"
import { CartSheetContent } from "@/components/cart-sheet"
import { useState } from "react"

export function Header() {
  const count = useStore((s) => s.count)
  const isSignedIn = useStore((s) => s.isSignedIn)
  const signIn = useStore((s) => s.signIn)
  const signOut = useStore((s) => s.signOut)
  const [q, setQ] = useState("")

  return (
    <header className="sticky top-0 z-40 border-b bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </Button>
          <Link href="/" className="font-semibold text-amber-700">
            Spice Route
          </Link>
        </div>

        <div className="hidden flex-1 items-center md:flex">
          <div className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search spices, herbs, blends..."
              className="pl-9"
              type="search"
              aria-label="Search products"
            />
          </div>
        </div>

        <nav className="flex items-center gap-2">
          <Button asChild variant="ghost" aria-label="Shop products">
            <Link href="/products">Shop</Link>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="relative bg-transparent" aria-label="Open cart sheet">
                <ShoppingCart className="mr-2 h-4 w-4" />
                Cart
                {count > 0 && (
                  <span
                    aria-label={`${count} items in cart`}
                    className="ml-2 inline-flex min-w-5 items-center justify-center rounded-full bg-amber-700 px-1.5 text-xs font-medium text-white"
                  >
                    {count}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:max-w-md">
              <SheetHeader>
                <SheetTitle>Your cart</SheetTitle>
              </SheetHeader>
              <CartSheetContent />
            </SheetContent>
          </Sheet>

          <Button
            variant="ghost"
            onClick={() => (isSignedIn ? signOut() : signIn())}
            aria-label={isSignedIn ? "Sign out" : "Sign in"}
          >
            <User className="mr-2 h-4 w-4" />
            {isSignedIn ? "Sign out" : "Sign in"}
          </Button>
        </nav>
      </div>

      <div className="px-4 pb-3 md:hidden">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search spices, herbs, blends..."
            className="pl-9"
            type="search"
            aria-label="Search products"
          />
        </div>
      </div>
    </header>
  )
}
