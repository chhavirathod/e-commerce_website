# Features (simple status and plan)

This page explains what’s working today, what’s left, what matters most, and the simple order to build the rest.

## What’s already working
- Browse sample products on the home page.
- Product details page at `/product/[slug]`.
- Shopping cart: add, increase/decrease, remove items; cart drawer and a full cart page.
- Frontend setup: Next.js, Tailwind, shadcn/ui, basic toasts and skeletons.
- Backend starter: Express server runs; Supabase client is configured.
- Database models are defined in Prisma (users, products, orders, etc.).
- Accounts: sign up/sign in, Google login, profile, addresses, order history.

## What’s left to build
- Product catalog: category pages, search and filters, use real data from the database (I will provide this afterwards), stock, reviews.
- Checkout and payments: simple checkout steps, choose address, pay with Stripe, confirmation page.
- Wishlist and basic “you may also like” recommendations (Low priority as of now).
- Admin: manage products and orders (basic version to start).
- Data and storage: run DB migrations, add seed data, create APIs, save cart/wishlist per user, store product images.

## Priorities
- High (do next)
   - Sign up/sign in with Supabase. DONE
   - Seed database and expose a Products API; switch frontend to use it. 
   - Product listing and category pages.
   - Checkout basics and Stripe payment.
   - Order confirmation and a simple order history.
   - Deploy with correct environment variables.
- Medium
   - Search and filters.
   - Wishlist.
   - Address book management.
   - Stock handling (show out of stock; reduce after order).
   - Admin basics (product CRUD, view orders).
   - Reviews and ratings.
- Low
   - Recommendations.
   - Admin analytics.
   - Move images to storage and use URLs.

## Simple build order
1) Set up the database: run migrations and add seed products/categories.
2) Add sign up/sign in with Supabase; protect pages that need a login.
3) Build a Products API and switch the frontend to load products from it.
4) Create `/products` and `/products/[category]` pages.
5) Save cart to the user account (keep guest cart and merge on login).
6) Build checkout steps and collect an address.
7) Add Stripe payments and create orders.
8) Show an order confirmation and a basic “My orders” page.
9) Add search and filters.
10) Add wishlist.
11) Add simple admin pages for products and orders.
12) Add reviews/ratings.
13) Move product images to Supabase Storage. (or any other free service for now).


