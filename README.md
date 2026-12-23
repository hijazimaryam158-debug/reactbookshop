# Pageturner Books

A small book shop built for my React.js assignment. You can browse books by genre, search, add books to a cart, and fill in a checkout form.

- **GitHub:** _paste your link here_
- **Live site:** _paste your Netlify link here_

## Built with

React, Redux Toolkit, React Router and plain CSS.

## Run it

```bash
npm install
npm start
```

Then open http://localhost:3000.

## Pages

- **Home** (`/`): welcome message and a few popular books
- **Books** (`/books`): all books, with a genre dropdown and search box
- **Cart** (`/cart`): cart items, total and checkout form

## Where the data comes from

Books are loaded with `fetch` from `public/books.json`, which works as a small fake API. The prices are made up.

## Requirements used

- **JSX, props, .map():** `BookList` makes a `BookCard` for each book
- **useState:** search box, genre dropdown, form fields
- **useEffect:** loading the books in `useBooks.js`
- **useContext:** theme (light/dark) in `ThemeContext.js`
- **Redux:** the cart in `store/cartSlice.js`
- **React Router:** 3 pages plus a 404 page in `App.js`
- **Form:** checkout form in `CheckoutForm.js`
- **Responsive styling:** `src/index.css`