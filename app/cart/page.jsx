import { Header } from "@/components/header"
import { CartSheetContent } from "@/components/cart-sheet"

export default function CartPage() {
  return (
    <main>
      <Header />
      <section className="mx-auto max-w-4xl px-4 py-8">
        <h1 className="text-2xl font-semibold">Your cart</h1>
        <div className="mt-6 rounded-lg border p-4">
          <CartSheetContent />
        </div>
      </section>
    </main>
  )
}
