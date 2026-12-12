# Session 44 – Create Context, useContext & a Shopping Cart (react-use-cart)

Rebuilt from the **iNSTANT FULL-ON-SW** recording *"Session44 2_12_2026_Create context &Use context & React use cart &Add item Items and some functions"* (instant37 app).

## What the session covered
- **Context API** – `Data/ApiData.js`:
  - `const apiValue = createContext()`
  - `function ApiData({ children })` loads the products once with **axios** and returns `<apiValue.Provider value={text}>{children}</apiValue.Provider>`
  - wrapping `<RouterProvider>` with `<ApiData>` in `index.js`
  - reading the data anywhere with `useContext(apiValue)` (ProductPage, DetailsPage) – no more duplicate API calls.
- **react-use-cart** (`npm i react-use-cart`)
  - `<CartProvider>` around the app
  - *Add To Cart* button → `const { addItem } = useCart(); addItem(item)`
  - `CartPage` with a `table-dark`: image, id, name, quantity, price (`Math.ceil(price * quantity)`), operations `-` / `+` (`updateItemQuantity`) and `×` (`removeItem`)
  - footer row with `totalItems` and `cartTotal`, header with `totalUniqueItems`, **Empty All** (`emptyCart`), and an empty-cart message using `isEmpty`.

## Project
Products (search), details and cart pages sharing one context and one cart; the navbar shows the cart count.

```bash
npm install
npm run dev
```
