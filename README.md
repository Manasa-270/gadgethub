# GadgetHub — React + Material UI

This is a React conversion starter based on the supplied GadgetHub HTML/CSS/JavaScript project.

## Requirements
- Node.js (20 or later recommended)
- npm

## Run locally
1. Extract this ZIP.
2. Open the extracted `GadgetHub-React-MUI` folder in VS Code.
3. Open the terminal in this folder.
4. Run:

```bash
npm install
npm start
```

The app opens at http://localhost:3000.

## Included
- React with Create React App
- Material UI components and theme
- React Router navigation (one BrowserRouter in `src/index.js`)
- Reusable Navbar, Footer, Layout and ProductCard
- Home, About, Products, Product details, Cart, Checkout, Contact, Login, Signup, Forgot Password, FAQ, Terms, Privacy, Orders and Wishlist routes
- Product catalogue derived from the original demonstration catalogue
- Original image assets and original CSS retained under `public/original/`
- Demo cart stored locally in browser localStorage

## Important
This is a frontend demonstration only. It does not include a backend, real authentication, order processing or payment gateway. Forms do not transmit information. Do not enter real personal, password or payment information.

## Project structure
```
src/
  components/
  data/
  pages/
  App.js
  index.js
  styles.css
public/
  index.html
  original/
    assets/
    css/
```

## Notes
- The original source files are preserved separately in the `public/original` folder.
- The React UI uses MUI and custom responsive CSS. It is a functional starter conversion, not a pixel-perfect one-to-one migration of every original HTML interaction.
