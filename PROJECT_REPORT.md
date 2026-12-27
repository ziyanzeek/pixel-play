# Pixel Play
## React-Based Web Application — Assignment 3 Project Report


---

## 1. Project overview

Pixel Play is a responsive e-commerce web application concept for browsing video games. Visitors can explore featured and API-provided products, search by title or description, filter by category, sort by price, view product details, and manage a shopping cart. It is built with React and JavaScript.

The checkout is a demonstration screen only. The application does not accept payments or place real orders. Four locally defined featured games provide video-game-specific listings; additional sample products come from the public Fake Store API.

## 2. Main features

- **Discover games:** responsive catalogue cards show images, categories, ratings, and prices.
- **Search and filter:** controlled search input, category buttons, and low-to-high/high-to-low price sorting.
- **Product details:** each product has a details route with description, rating, price, and add-to-cart action.
- **Shopping cart:** add products, increase or decrease quantity, remove items, and see subtotal and total.
- **Newsletter interaction:** a controlled email form validates input and displays a confirmation state.
- **API feedback:** loading and error states appear while product data is fetched; local featured games remain available if the request fails.
- **Responsive styling:** CSS adapts the layout for smaller screens.

## 3. Assignment requirement coverage

| Assignment requirement | Where it is demonstrated |
|---|---|
| JavaScript functions and arrow functions | Currency formatting, category mapping, cart operations, submit handlers, and event callbacks |
| Arrays and objects | Product records, cart items, category options, and API response mapping |
| `map()` | Rendering game/category/cart lists and converting API products |
| `filter()` | Search/category filtering and removing a cart item |
| `find()` | Finding an existing cart item and local product details |
| Destructuring | Product fields, component props, route parameters, and context values |
| Spread operator | Combining catalogue data and updating cart arrays/objects immutably |
| JSX and reusable components | Header, product card, newsletter form, footer, and page components |
| Props | Product card receives a game and list position as props |
| `useState` | Search, selected category, sort order, API state, newsletter state, and cart state |
| Lists and keys | Product cards, category buttons, and cart items use stable keys |
| Conditional rendering | API loading/error messages, empty results/cart, product state, and form confirmation |
| Forms, controlled inputs, event handling | Search field, newsletter email form, category/sort controls, and cart buttons |
| Public API with `useEffect` | Fetches product list and selected product from Fake Store API |
| Loading and error handling | Catalogue fetch shows loading and error feedback and retains featured products on failure |
| React Router, at least two pages | Routes for discovery (`/`), product details (`/game/:id`), and cart (`/cart`) |
| Context API | `StoreContext` shares cart state and actions across routes |
| Responsive user-friendly design | Custom CSS layout, mobile breakpoints, accessible labels, and interactive states |

## 4. Implementation and data flow

`main.jsx` mounts the application inside `BrowserRouter` and `StoreProvider`. `App.jsx` defines the shared header/footer and routes. The discovery page loads product data in `useEffect`, combines it with the local featured game array, then derives a displayed list from the search, category, and sort controls. Reusable `GameCard` components present each product.

The cart is stored in React Context so each page can read or update the same cart. Cart updates use array methods and spread syntax to return updated state. The total is derived from item prices and quantities. No backend or payment service is connected.

## 5. API used

**Fake Store API**  
Product list: `https://fakestoreapi.com/products`  
Single product: `https://fakestoreapi.com/products/{id}`

The API supplies sample e-commerce data for demonstrating `fetch`, `useEffect`, loading states, and error handling. The sample catalogue is not a live inventory of video games. Four featured video game products are defined locally in `src/data/games.js`.

## 6. Tools and technologies

- React and JavaScript (ES modules)
- Vite development server and production build tool
- React Router for client-side navigation
- React Context API for shared cart state
- CSS for responsive layout and visual styling
- Lucide React icons
- Fake Store API for public sample product data
- Git and GitHub for source control; Vercel for deployment

## 7. Screenshots

Add screenshots from the deployed application before exporting this report to PDF. Capture the full browser page or crop out unrelated desktop content.

### 7.1 Store home and catalogue

*[Insert screenshot showing the home hero and game catalogue.]*

### 7.2 Search or category filtering

*[Insert screenshot showing a search query or selected category.]*

### 7.3 Product details

*[Insert screenshot of a game's details page.]*

### 7.4 Shopping cart

*[Insert screenshot showing cart item(s), quantity, and total.]*

## 8. Source and live application

**GitHub repository:** https://github.com/ziyanzeek/pixel-play  
**Live application:** [Paste your Vercel deployment URL here]

## 9. Run instructions

1. Install Node.js LTS.
2. Clone the GitHub repository and open a terminal in its folder.
3. Run `npm install`.
4. Run `npm run dev` and open the local URL printed in the terminal.
5. Run `npm run build` to create the production files in `dist/`.

## 10. Conclusion

Pixel Play demonstrates the required React and JavaScript concepts in an interactive e-commerce scenario. It includes multiple routed pages, shared cart data, controlled user inputs, product search and filtering, and public API integration with loading and error handling. The project is suitable as a frontend assignment demonstration; real stock, authentication, order storage, and payment processing are outside its scope.
