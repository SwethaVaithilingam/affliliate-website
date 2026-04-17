# Rubs — Affiliate Marketing Website

A curated affiliate marketing website built with React and Tailwind CSS.

## Categories
- 💄 Beauty Products
- 👗 Fashion Products
- 📚 Books
- 🛒 Groceries
- 🏮 Decorative Products
- 📱 Electronics

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ProductCard.jsx
│   ├── HeroBanner.jsx
│   └── CategorySection.jsx
├── pages/
│   ├── Home.jsx
│   ├── CategoryPage.jsx
│   ├── ProductDetail.jsx
│   ├── About.jsx
│   ├── SearchResults.jsx
│   └── NotFound.jsx
├── data/
│   ├── categories.js
│   ├── products.js
│   └── affiliateLinks.js
├── App.jsx
└── index.js
```

## Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Install Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Start development server
npm start
```

### Build for Production

```bash
npm run build
```

## Customisation

- **Products**: Edit `src/data/products.js` to add/update products and affiliate links.
- **Categories**: Edit `src/data/categories.js` to add or rename categories.
- **Affiliate Config**: Edit `src/data/affiliateLinks.js` to update your affiliate tag/ID.
- **Branding**: Update colors in `tailwind.config.js` under `colors.rubs`.

## Affiliate Disclosure

This project is set up to display proper affiliate disclosures as required by FTC guidelines.
Update the disclosure text in `Footer.jsx` and `ProductDetail.jsx` as needed.
