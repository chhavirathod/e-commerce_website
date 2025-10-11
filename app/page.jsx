// // Add this to your globals.css or tailwind config:
// // .scrollbar-hide {
// //   -ms-overflow-style: none;
// //   scrollbar-width: none;
// // }
// // .scrollbar-hide::-webkit-scrollbar {
// //   display: none;
// // }

// app/page.jsx (Temporary Test Code)
import React from 'react';

export default function HomePage() {
  return (
    <div>
      <h1>Hello Vercel, Am I Visible?</h1>
    </div>
  );
}

// "use client";

// import { useEffect, useMemo, useState } from "react";
// import { useSearchParams } from "next/navigation";
// import { Header } from "@/components/header";
// import { Card, CardContent } from "@/components/ui/card";
// import { Skeleton } from "../components/ui/skeleton";
// import * as productsModule from "../data/products";
// import { Button } from "@/components/ui/button";
// import { ProductCard, toSlug } from "@/components/product-card";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   Collapsible,
//   CollapsibleContent,
//   CollapsibleTrigger,
// } from "@/components/ui/collapsible";
// import { Badge } from "@/components/ui/badge";
// import { ChevronDown, Filter } from "lucide-react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";

// function normalizeProducts(raw) {
//   const arr = raw?.default || raw?.products || raw;
//   if (!Array.isArray(arr)) return [];
//   return arr.map((p, idx) => ({
//     id: String(p.id ?? idx + 1),
//     name: p.name ?? p.title ?? "Product",
//     price: Number(p.price ?? 0),
//     rating: p.rating ?? 4.5,
//     image: p.image ?? p.imageUrl ?? null,
//     description: p.description ?? "",
//     origin: p.origin,
//     category: p.category,
//     slug: toSlug(p.name ?? p.title ?? `product-${idx + 1}`),
//   }));
// }

// // Breadcrumb Component
// function Breadcrumb({ activeCategory, searchQuery }) {
//   if (searchQuery) {
//     return (
//       <nav className="flex mb-4 text-sm text-gray-600">
//         <Link href="/" className="hover:text-amber-700">
//           Home
//         </Link>
//         <span className="mx-2">/</span>
//         <span>Search Results</span>
//       </nav>
//     );
//   }

//   return (
//     <nav className="flex mb-4 text-sm text-gray-600">
//       <Link href="/" className="hover:text-amber-700">
//         Home
//       </Link>
//       {activeCategory && activeCategory !== "All Spices" && (
//         <>
//           <span className="mx-2">/</span>
//           <span className="text-amber-700 font-medium">{activeCategory}</span>
//         </>
//       )}
//     </nav>
//   );
// }

// // Filter Sidebar Component
// function FilterSidebar({
//   products,
//   filters,
//   onFiltersChange,
//   isOpen,
//   onToggle,
// }) {
//   const priceRanges = [
//     { label: "Under $5", min: 0, max: 5 },
//     { label: "$5 - $10", min: 5, max: 10 },
//     { label: "$10 - $15", min: 10, max: 15 },
//     { label: "Over $15", min: 15, max: Infinity },
//   ];

//   const origins = [...new Set(products.map((p) => p.origin).filter(Boolean))];
//   const ratings = [4.5, 4.0, 3.5, 3.0];

//   const handleFilterChange = (type, value, checked) => {
//     const newFilters = { ...filters };

//     if (type === "rating") {
//       // For rating, only allow one selection at a time
//       if (checked) {
//         newFilters[type] = [value];
//       } else {
//         newFilters[type] = [];
//       }
//     } else {
//       // For other filters, allow multiple selections
//       if (!newFilters[type]) {
//         newFilters[type] = [];
//       }

//       if (checked) {
//         newFilters[type] = [...newFilters[type], value];
//       } else {
//         newFilters[type] = newFilters[type].filter((item) => item !== value);
//       }
//     }

//     onFiltersChange(newFilters);
//   };

//   const clearAllFilters = () => {
//     onFiltersChange({});
//   };

//   const FilterSection = ({ title, items, type, renderItem }) => (
//     <Collapsible defaultOpen>
//       <CollapsibleTrigger className="flex items-center justify-between w-full py-2 text-left font-medium hover:text-amber-700">
//         {title}
//         <ChevronDown className="h-4 w-4" />
//       </CollapsibleTrigger>
//       <CollapsibleContent className="space-y-2 mt-2">
//         {items.map((item, index) => renderItem(item, index))}
//       </CollapsibleContent>
//     </Collapsible>
//   );

//   return (
//     <div className={`${isOpen ? "block" : "hidden"} lg:block lg:w-64 pr-8`}>
//       <div className="bg-white border rounded-lg p-4">
//         <div className="flex items-center justify-between mb-4">
//           <h3 className="font-semibold flex items-center gap-2">
//             <Filter className="h-4 w-4" />
//             Filters
//           </h3>
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={clearAllFilters}
//             className="text-amber-700 hover:text-amber-800"
//           >
//             Clear All
//           </Button>
//         </div>

//         <div className="space-y-6">
//           <FilterSection
//             title="Price Range"
//             items={priceRanges}
//             type="price"
//             renderItem={(range, index) => (
//               <label
//                 key={index}
//                 className="flex items-center space-x-2 cursor-pointer"
//               >
//                 <input
//                   type="checkbox"
//                   checked={filters.price?.includes(range.label) || false}
//                   onChange={(e) =>
//                     handleFilterChange("price", range.label, e.target.checked)
//                   }
//                   className="rounded border-gray-300 text-amber-600 focus:ring-amber-500"
//                 />
//                 <span className="text-sm">{range.label}</span>
//               </label>
//             )}
//           />

//           <FilterSection
//             title="Origin"
//             items={origins}
//             type="origin"
//             renderItem={(origin, index) => (
//               <label
//                 key={index}
//                 className="flex items-center space-x-2 cursor-pointer"
//               >
//                 <input
//                   type="checkbox"
//                   checked={filters.origin?.includes(origin) || false}
//                   onChange={(e) =>
//                     handleFilterChange("origin", origin, e.target.checked)
//                   }
//                   className="rounded border-gray-300 text-amber-600 focus:ring-amber-500"
//                 />
//                 <span className="text-sm">{origin}</span>
//               </label>
//             )}
//           />

//           <FilterSection
//             title="Minimum Rating"
//             items={ratings}
//             type="rating"
//             renderItem={(rating, index) => (
//               <label
//                 key={index}
//                 className="flex items-center space-x-2 cursor-pointer"
//               >
//                 <input
//                   type="radio"
//                   name="rating"
//                   checked={filters.rating?.[0] === rating || false}
//                   onChange={(e) =>
//                     handleFilterChange("rating", rating, e.target.checked)
//                   }
//                   className="rounded-full border-gray-300 text-amber-600 focus:ring-amber-500"
//                 />
//                 <span className="text-sm">{rating}+ stars</span>
//               </label>
//             )}
//           />
//         </div>
//       </div>
//     </div>
//   );
// }

// // Pagination Component
// function Pagination({
//   currentPage,
//   totalPages,
//   onPageChange,
//   itemsPerPage,
//   onItemsPerPageChange,
// }) {
//   if (totalPages <= 1) return null;

//   const pages = [];
//   const showPages = 5;
//   let startPage = Math.max(1, currentPage - Math.floor(showPages / 2));
//   let endPage = Math.min(totalPages, startPage + showPages - 1);

//   if (endPage - startPage + 1 < showPages) {
//     startPage = Math.max(1, endPage - showPages + 1);
//   }

//   for (let i = startPage; i <= endPage; i++) {
//     pages.push(i);
//   }

//   return (
//     <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8">
//       <div className="flex items-center gap-2">
//         <span className="text-sm text-gray-600">Show:</span>
//         <Select
//           value={itemsPerPage.toString()}
//           onValueChange={onItemsPerPageChange}
//         >
//           <SelectTrigger className="w-20">
//             <SelectValue />
//           </SelectTrigger>
//           <SelectContent>
//             <SelectItem value="8">8</SelectItem>
//             <SelectItem value="16">16</SelectItem>
//             <SelectItem value="24">24</SelectItem>
//             <SelectItem value="50">50</SelectItem>
//           </SelectContent>
//         </Select>
//         <span className="text-sm text-gray-600">per page</span>
//       </div>

//       <div className="flex items-center gap-2">
//         <Button
//           variant="outline"
//           size="sm"
//           onClick={() => onPageChange(currentPage - 1)}
//           disabled={currentPage === 1}
//         >
//           Previous
//         </Button>

//         {startPage > 1 && (
//           <>
//             <Button variant="outline" size="sm" onClick={() => onPageChange(1)}>
//               1
//             </Button>
//             {startPage > 2 && <span className="text-gray-400">...</span>}
//           </>
//         )}

//         {pages.map((page) => (
//           <Button
//             key={page}
//             variant={currentPage === page ? "default" : "outline"}
//             size="sm"
//             onClick={() => onPageChange(page)}
//             className={
//               currentPage === page ? "bg-amber-700 hover:bg-amber-800" : ""
//             }
//           >
//             {page}
//           </Button>
//         ))}

//         {endPage < totalPages && (
//           <>
//             {endPage < totalPages - 1 && (
//               <span className="text-gray-400">...</span>
//             )}
//             <Button
//               variant="outline"
//               size="sm"
//               onClick={() => onPageChange(totalPages)}
//             >
//               {totalPages}
//             </Button>
//           </>
//         )}

//         <Button
//           variant="outline"
//           size="sm"
//           onClick={() => onPageChange(currentPage + 1)}
//           disabled={currentPage === totalPages}
//         >
//           Next
//         </Button>
//       </div>
//     </div>
//   );
// }

// export default function Page() {
//   const [loading, setLoading] = useState(true);
//   const [sortBy, setSortBy] = useState("featured");
//   const [currentPage, setCurrentPage] = useState(1);
//   const [itemsPerPage, setItemsPerPage] = useState(8);
//   const [filters, setFilters] = useState({});
//   const [showFilters, setShowFilters] = useState(false);
//   const router = useRouter();

//   const searchParams = useSearchParams();
//   const searchQuery = searchParams.get("q") || "";
//   const urlCategory = searchParams.get("category");
//   const [activeCategory, setActiveCategory] = useState(
//     urlCategory || "All Spices"
//   );

//   const products = useMemo(() => normalizeProducts(productsModule), []);
//   const allCategories = productsModule.categories;

//   const handleCategoryClick = (category) => {
//     setActiveCategory(category);
//     setCurrentPage(1); // Reset to first page

//     // Always use category parameter in URL, even for "All Spices"
//     const newUrl = `/?category=${encodeURIComponent(category)}`;
//     router.replace(newUrl, { scroll: false });
//   };

//   // Apply filters and search
//   const filteredProducts = useMemo(() => {
//     let list = products;

//     // Search filter
//     if (searchQuery) {
//       const lowerCaseQuery = searchQuery.toLowerCase();
//       list = list.filter(
//         (product) =>
//           product.name.toLowerCase().includes(lowerCaseQuery) ||
//           (product.description &&
//             product.description.toLowerCase().includes(lowerCaseQuery))
//       );
//     }
//     // Category filter - only filter if it's not "All Spices"
//     else if (activeCategory && activeCategory !== "All Spices") {
//       list = list.filter((product) => product.category === activeCategory);
//     }
//     // For "All Spices" without search, show all products (don't limit to 8)

//     // Apply additional filters
//     if (filters.price?.length > 0) {
//       list = list.filter((product) => {
//         return filters.price.some((priceRange) => {
//           switch (priceRange) {
//             case "Under $5":
//               return product.price < 5;
//             case "$5 - $10":
//               return product.price >= 5 && product.price < 10;
//             case "$10 - $15":
//               return product.price >= 10 && product.price < 15;
//             case "Over $15":
//               return product.price >= 15;
//             default:
//               return true;
//           }
//         });
//       });
//     }

//     if (filters.origin?.length > 0) {
//       list = list.filter((product) => filters.origin.includes(product.origin));
//     }

//     if (filters.rating?.length > 0) {
//       const minRating = Math.max(...filters.rating);
//       list = list.filter((product) => product.rating >= minRating);
//     }

//     return list;
//   }, [searchQuery, products, activeCategory, filters]);

//   // Apply sorting
//   const sortedProducts = useMemo(() => {
//     const sorted = [...filteredProducts];

//     switch (sortBy) {
//       case "price-low":
//         return sorted.sort((a, b) => a.price - b.price);
//       case "price-high":
//         return sorted.sort((a, b) => b.price - a.price);
//       case "rating":
//         return sorted.sort((a, b) => b.rating - a.rating);
//       case "name":
//         return sorted.sort((a, b) => a.name.localeCompare(b.name));
//       case "newest":
//         return sorted.sort((a, b) => b.id - a.id);
//       case "featured":
//       default:
//         return sorted;
//     }
//   }, [filteredProducts, sortBy]);

//   // Pagination
//   const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
//   const startIndex = (currentPage - 1) * itemsPerPage;
//   const paginatedProducts = sortedProducts.slice(
//     startIndex,
//     startIndex + itemsPerPage
//   );

//   // Reset page when filters change
//   useEffect(() => {
//     setCurrentPage(1);
//   }, [filters, sortBy, activeCategory, searchQuery]);

//   useEffect(() => {
//     const t = setTimeout(() => setLoading(false), 1500);
//     return () => clearTimeout(t);
//   }, []);

//   const sectionTitle = searchQuery
//     ? `Search Results for "${searchQuery}"`
//     : activeCategory;

//   const showHeroSection =
//     !searchQuery && activeCategory === "All Spices" && !urlCategory;

//   return (
//     <main>
//       <Header />

//       {showHeroSection && (
//         <section aria-label="Hero" className="bg-amber-50">
//           <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
//             <div className="grid items-center gap-6 md:grid-cols-2">
//               <div>
//                 <h1 className="text-pretty text-3xl font-semibold leading-tight text-amber-800 md:text-4xl">
//                   Authentic Flavors, Delivered.
//                 </h1>
//                 <p className="mt-3 max-w-prose text-balance text-muted-foreground">
//                   Small-batch spices and blends sourced from trusted farms.
//                   Fresh, fragrant, and traceable—delivered to your kitchen.
//                 </p>
//               </div>
//               <Card className="border-amber-100">
//                 <CardContent className="p-0">
//                   <img
//                     src="/assorted-spices-flatlay.png"
//                     alt="Assorted spices flatlay"
//                     className="h-full w-full rounded-md object-cover"
//                   />
//                 </CardContent>
//               </Card>
//             </div>
//           </div>
//         </section>
//       )}

//       <section aria-label="Products list" className="py-10">
//         <div className="mx-auto max-w-6xl px-4">
//           <Breadcrumb
//             activeCategory={activeCategory}
//             searchQuery={searchQuery}
//           />

//           {!searchQuery && (
//             <div className="mb-6 flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
//               {allCategories.map((category) => (
//                 <Button
//                   key={category}
//                   variant={activeCategory === category ? "default" : "outline"}
//                   size="sm"
//                   className={
//                     activeCategory === category
//                       ? "bg-amber-700 hover:bg-amber-800 text-white whitespace-nowrap flex-shrink-0 text-xs px-3 py-1.5 h-auto"
//                       : "bg-transparent whitespace-nowrap flex-shrink-0 text-xs px-3 py-1.5 h-auto"
//                   }
//                   onClick={() => handleCategoryClick(category)}
//                 >
//                   {category}
//                   {activeCategory === category && (
//                     <Badge
//                       variant="secondary"
//                       className="ml-1 bg-amber-100 text-amber-800 text-xs px-1 py-0"
//                     >
//                       {filteredProducts.length}
//                     </Badge>
//                   )}
//                 </Button>
//               ))}
//             </div>
//           )}

//           <div className="flex items-center justify-between mb-6">
//             <div>
//               <h2 className="text-pretty text-2xl font-semibold">
//                 {sectionTitle}
//               </h2>
//               <p className="text-sm text-gray-600 mt-1">
//                 {sortedProducts.length} product
//                 {sortedProducts.length !== 1 ? "s" : ""} found
//               </p>
//             </div>

//             <div className="flex items-center gap-4">
//               <Button
//                 variant="outline"
//                 size="sm"
//                 onClick={() => setShowFilters(!showFilters)}
//                 className="lg:hidden flex items-center gap-2"
//               >
//                 <Filter className="h-4 w-4" />
//                 Filters
//               </Button>

//               <div className="flex items-center gap-2">
//                 <span className="text-sm text-gray-600">Sort by:</span>
//                 <Select value={sortBy} onValueChange={setSortBy}>
//                   <SelectTrigger className="w-48">
//                     <SelectValue />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="featured">Featured</SelectItem>
//                     <SelectItem value="price-low">
//                       Price: Low to High
//                     </SelectItem>
//                     <SelectItem value="price-high">
//                       Price: High to Low
//                     </SelectItem>
//                     <SelectItem value="rating">Rating: High to Low</SelectItem>
//                     <SelectItem value="name">Name: A to Z</SelectItem>
//                     <SelectItem value="newest">Newest</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </div>
//             </div>
//           </div>

//           <div className="flex gap-8 relative">
//             <FilterSidebar
//               products={products}
//               filters={filters}
//               onFiltersChange={setFilters}
//               isOpen={showFilters}
//               onToggle={() => setShowFilters(!showFilters)}
//             />

//             <div className="flex-1 min-w-0">
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
//                 {loading && showHeroSection
//                   ? Array.from({ length: itemsPerPage }).map((_, i) => (
//                       <Card key={i} className="h-full">
//                         <CardContent className="p-4">
//                           <div className="space-y-3">
//                             <Skeleton className="h-40 w-full rounded-md" />
//                             <Skeleton className="h-4 w-3/4" />
//                             <Skeleton className="h-4 w-1/2" />
//                             <div className="flex gap-2 pt-2">
//                               <Skeleton className="h-9 w-full" />
//                               <Skeleton className="h-9 w-full" />
//                             </div>
//                           </div>
//                         </CardContent>
//                       </Card>
//                     ))
//                   : paginatedProducts.map((p, i) => (
//                       <ProductCard
//                         key={p.id ?? i}
//                         product={{
//                           id: String(p.id),
//                           name: p.name,
//                           price: Number(p.price),
//                           rating: p.rating,
//                           image: p.image,
//                           slug: p.slug,
//                           description: p.description,
//                           origin: p.origin,
//                         }}
//                       />
//                     ))}
//               </div>

//               {paginatedProducts.length === 0 && !loading && (
//                 <div className="text-center py-12">
//                   <p className="text-muted-foreground text-lg">
//                     {searchQuery
//                       ? `No products found for "${searchQuery}".`
//                       : "No products match your current filters."}
//                   </p>
//                   {Object.keys(filters).length > 0 && (
//                     <Button
//                       variant="outline"
//                       onClick={() => setFilters({})}
//                       className="mt-4"
//                     >
//                       Clear Filters
//                     </Button>
//                   )}
//                 </div>
//               )}

//               <Pagination
//                 currentPage={currentPage}
//                 totalPages={totalPages}
//                 onPageChange={setCurrentPage}
//                 itemsPerPage={itemsPerPage}
//                 onItemsPerPageChange={(value) =>
//                   setItemsPerPage(parseInt(value))
//                 }
//               />
//             </div>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }
