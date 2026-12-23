# AUREL

A React and TypeScript storefront prototype built with Vite, Tailwind CSS, React Router, Motion and Lucide.

```sh
npm install
npm run dev
npm run build
```

The sample catalog lives in `src/data.ts`, and its photography is served locally from `public/aurel`. The shopping bag, wishlist, promo selection, recent searches and demo orders are browser-local. `AUREL10` applies a 10% product discount in the bag. Account, newsletter, contact and checkout flows do not contact a server, create real accounts or process payments.

When deploying the build to a static host, serve `index.html` for storefront routes so links to products and categories work on direct visits.
