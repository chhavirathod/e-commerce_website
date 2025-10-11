//frontend\components\header.jsx
"use client";

import Link from "next/link";
import { Search, ShoppingCart, User, Menu, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useStore } from "@/lib/store";
import { CartSheetContent } from "@/components/cart-sheet";
import { useState, useEffect, useMemo } from "react";
import AuthPage from "../auth/auth-page";
import { supabase } from "../src/supabaseClient";
import { useRouter } from "next/navigation";
import { products } from "@/data/products";

export function Header() {
  const count = useStore((s) => s.count);
  const isSignedIn = useStore((s) => s.isSignedIn);
  const signIn = useStore((s) => s.signIn);
  const signOut = useStore((s) => s.signOut);
  const [q, setQ] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [history, setHistory] = useState([]);
  const router = useRouter();
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const saveCart = useStore((s) => s.saveCart);
  const loadCart = useStore((s) => s.loadCart);
  const clear = useStore((s) => s.clear); 
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    const savedHistory =
      JSON.parse(localStorage.getItem("searchHistory")) || [];
    setHistory(savedHistory);
  }, []);

  useEffect(() => {
    const initialLoad = async () => {
        setIsAuthLoading(true); 
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
            signIn();
            await loadCart(session.user.id);
        }
        setIsAuthLoading(false); 
    };
    initialLoad();
    }, []);

  useEffect(() => {
    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setIsAuthLoading(true); 
        if (session) {
          signIn();
          if (event === 'SIGNED_IN') {
          await loadCart(session.user.id);
        }
        } else {
          signOut();
          clear();
        }
        setIsModalOpen(false);
        setIsAuthLoading(false); 
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [signIn, signOut, loadCart, clear]);

  const handleAuthClick = () => {
    if (isSignedIn) {
      handleSignOut();
    } else {
      handleSignIn();
    }
  };

  const handleSignIn = () => {
    setIsModalOpen(true);
  };

  const handleSignOut = async () => {
  const { data: { user } } = await supabase.auth.getUser();

  if (user) {
        try {
            await saveCart(user.id);
            console.log("Cart saved successfully before logout.");
        } catch (e) {
            console.error("Cart save failed during logout, proceeding anyway:", e);
        }
    }

  const { error } = await supabase.auth.signOut();
  if (error) {
    console.error('Error signing out:', error.message);
  } else {
    window.location.href = '/';
  }
};

  const suggestions = useMemo(() => {
    if (q.length === 0) return [];
    const lowerCaseQ = q.toLowerCase();
    return products
      .filter((p) => p.name.toLowerCase().includes(lowerCaseQ))
      .slice(0, 5);
  }, [q]);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQ(value);
    setHighlightedIndex(-1);
    setShowDropdown(true);

    if (value === "") {
      router.push("/");
    }
  };

  const handleInputFocus = () => {
    setShowDropdown(true);
    setHighlightedIndex(-1);
  };

  const handleSearch = (e) => {
    if (e.key === "Enter") {
      if (highlightedIndex >= 0 && suggestions.length > 0) {
        const selectedItemName = suggestions[highlightedIndex].name;
        handleDropdownItemClick(selectedItemName);
      } else if (q) {
        const newHistory = [
          q,
          ...history.filter((item) => item !== q).slice(0, 4),
        ];
        setHistory(newHistory);
        localStorage.setItem("searchHistory", JSON.stringify(newHistory));
        router.push(`/?q=${q}`);
      }
      setShowDropdown(false);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIndex((prevIndex) => (prevIndex + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIndex(
        (prevIndex) => (prevIndex - 1 + suggestions.length) % suggestions.length
      );
    }
  };

  const handleDropdownItemClick = (item) => {
    setQ(item);
    router.push(`/?q=${item}`);
    setShowDropdown(false);
  };

  const handleClearHistoryItem = (itemToRemove, e) => {
    e.stopPropagation();
    const newHistory = history.filter((item) => item !== itemToRemove);
    setHistory(newHistory);
    localStorage.setItem("searchHistory", JSON.stringify(newHistory));
  };

  return (
    <header className="sticky top-0 z-40 border-b bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Open menu"
          >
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
              onChange={handleInputChange}
              onKeyDown={handleSearch}
              onFocus={handleInputFocus}
              onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
              placeholder="Search spices, herbs, blends..."
              className="pl-9"
              type="search"
              aria-label="Search products"
            />

            {showDropdown && (
              <div className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-200 rounded-md shadow-lg z-50">
                {suggestions.length > 0 ? (
                  suggestions.map((p, index) => (
                    <div
                      key={p.slug}
                      className={`px-4 py-2 cursor-pointer ${
                        index === highlightedIndex ? 'bg-gray-200' : 'hover:bg-gray-100'
                      } flex justify-between items-center`}
                      onClick={() => handleDropdownItemClick(p.name)}
                      onMouseEnter={() => setHighlightedIndex(index)}
                    >
                      {p.name}
                    </div>
                  ))
                )
                  : q.length === 0 &&
                    history.length > 0 && (
                      <div>
                        <div className="p-2 text-sm text-gray-500">
                          Recent searches
                        </div>
                        {history.map((item) => (
                          <div
                            key={item}
                            className="flex items-center justify-between px-4 py-2 cursor-pointer hover:bg-gray-100"
                            onClick={() => handleDropdownItemClick(item)}
                          >
                            <span>{item}</span>
                            <X
                              className="w-4 h-4 text-gray-400 hover:text-gray-600"
                              onClick={(e) => handleClearHistoryItem(item, e)}
                            />
                          </div>
                        ))}
                      </div>
                    )}
              </div>
            )}
          </div>
        </div>

        <nav className="flex items-center gap-2">
          <Button asChild variant="ghost" aria-label="Shop products">
            <Link href="/products">Shop</Link>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                className="relative bg-transparent"
                aria-label="Open cart sheet"
              >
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
            <SheetContent side="right" className="w-full sm:max-w-md" aria-describedby={undefined}>
              <SheetHeader>
                <SheetTitle>Your cart</SheetTitle>
              </SheetHeader>
              <CartSheetContent />
            </SheetContent>
          </Sheet>

          <Button
            variant="ghost"
            onClick={handleAuthClick}
            aria-label={isSignedIn ? "Sign out" : "Sign in"}
            disabled={isAuthLoading} 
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
            onKeyDown={handleSearch}
            placeholder="Search spices, herbs, blends..."
            className="pl-9"
            type="search"
            aria-label="Search products"
          />
        </div>
      </div>
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
          <div
            style={{ marginTop: "90vh" }}
            className="relative w-full max-w-sm p-8 mt-90vh bg-white rounded-lg shadow-lg"
          >
            <button
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 focus:outline-none"
              onClick={() => setIsModalOpen(false)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            <AuthPage />
          </div>
        </div>
      )}
    </header>
  );
}
