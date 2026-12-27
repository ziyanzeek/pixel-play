# Pixel Play — Video Game Store

A responsive React e-commerce storefront concept for browsing video games, searching and filtering a catalogue, viewing product details, and managing a shopping cart.

## Features
- Responsive game discovery page, search, category filters, and price sorting
- Product details page and React Router navigation
- Shared cart state with Context API, quantity controls, remove action, and totals
- Public product data fetched with `useEffect`, including loading and error states
- Controlled newsletter form and demo checkout confirmation
- Local featured game data keeps the storefront useful if the API is unavailable

## Tech and assignment concepts
React, JavaScript ES modules, Vite, React Router, Context API, CSS, Lucide icons, Fake Store API.
The source demonstrates JSX, reusable components, props, `useState`, lists and keys, conditional rendering, functions and arrow functions, arrays and objects, `map()`, `filter()`, `find()`, destructuring, spread syntax, controlled inputs, event handlers, `fetch()`, and `useEffect`.

## Run locally
1. Install Node.js (LTS) and Git.
2. Open a terminal in the project folder.
3. Run `npm install`.
4. Run `npm run dev` and open the local URL shown in the terminal.
5. Run `npm run build` to create the production build in `dist/`.

## API
Products are loaded from `https://fakestoreapi.com/products`. The API is demonstration data; it does not provide real video game inventory or payment processing. Four featured game listings are bundled locally.

## Publish
Push the full folder to a GitHub repository. In Vercel or Netlify, import that repository, use `npm run build` as the build command and `dist` as the output directory. No environment variables are needed. React Router fallback is configured in `vercel.json` and `public/_redirects`.

## Project report
See `REPORT_TEMPLATE.md`. Add your name, student ID, and screenshots after running the application, then export it as PDF.
