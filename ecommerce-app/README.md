# 🛍️ ShopVerse - Premium E-commerce Frontend

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16.1-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2.0-purple?style=for-the-badge&logo=redux)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-06B6D4?style=for-the-badge&logo=tailwindcss)

**A modern, production-ready e-commerce frontend built with cutting-edge technologies**

[🚀 Live Demo](#) • [📖 Documentation](#features) • [🐛 Report Bug](https://github.com/yourusername/shopverse/issues)

</div>

---

## ✨ Features

### 🏪 Product Catalog

- **Dynamic product listing** from [Fake Store API](https://fakestoreapi.com/)
- **Smart search** with debounced input
- **Category filtering** for Electronics, Jewelry, Men's & Women's Clothing
- **Price sorting** (Low to High / High to Low)
- **Rating-based filtering**

### 🛒 Shopping Cart

- Add, remove, and update product quantities
- Real-time price calculations
- Persistent cart using **LocalStorage**
- Slide-out cart drawer for quick access
- Free shipping progress indicator

### ❤️ Wishlist

- Save favorite products
- Move items directly to cart
- Persistent wishlist storage

### 📦 Product Details

- High-quality image gallery with zoom
- Detailed product descriptions
- Star ratings and review counts
- Related products suggestions
- Quantity selector

### 💳 Checkout

- Complete shipping form
- Multiple payment method options (UI only)
- Order summary with tax calculation
- Order confirmation modal

### 🎨 Design & UX

- **Dark theme** with emerald/teal accent colors
- **Glassmorphism** effects
- **Smooth animations** and transitions
- **Skeleton loaders** during data fetching
- **Empty states** and error handling
- **Fully responsive** (Mobile, Tablet, Desktop)

---

## 🛠️ Tech Stack

| Technology         | Purpose                         |
| ------------------ | ------------------------------- |
| **Next.js 16**     | React Framework with App Router |
| **TypeScript**     | Type Safety                     |
| **Redux Toolkit**  | State Management                |
| **Tailwind CSS 4** | Styling                         |
| **Fake Store API** | Product Data                    |

---

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page
│   ├── products/          # Product listing
│   ├── product/[id]/      # Product details
│   ├── cart/              # Shopping cart
│   ├── wishlist/          # Wishlist
│   └── checkout/          # Checkout
├── components/
│   ├── ui/                # Reusable UI components
│   ├── layout/            # Header, Footer, MobileNav
│   ├── products/          # Product-specific components
│   └── cart/              # Cart components
├── store/                 # Redux Toolkit store
│   └── slices/            # Cart, Wishlist, Products slices
├── lib/                   # API client & utilities
└── types/                 # TypeScript definitions
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/shopverse.git

# Navigate to project directory
cd shopverse/ecommerce-app

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## 📱 Screenshots

### Home Page

Modern hero section with featured products and category showcase.

### Products Page

Full product catalog with search, filters, and sorting.

### Product Details

Detailed product view with image gallery and add to cart.

### Shopping Cart

Cart items with quantity controls and order summary.

### Checkout

Complete checkout form with order confirmation.

---

## 🔧 Configuration

### Environment Variables

No environment variables required. The app uses the public Fake Store API.

### Image Domains

External images are configured in `next.config.ts`:

- `fakestoreapi.com` - Product images
- `images.unsplash.com` - Category images

---

## 📝 API Reference

This project uses the [Fake Store API](https://fakestoreapi.com/):

| Endpoint                       | Description          |
| ------------------------------ | -------------------- |
| `GET /products`                | All products         |
| `GET /products/:id`            | Single product       |
| `GET /products/categories`     | All categories       |
| `GET /products/category/:name` | Products by category |

---

## 🎯 Performance Optimizations

- ⚡ **Next.js Image Optimization** for lazy loading
- 🧠 **Memoized components** with React.memo
- 📦 **Code splitting** via dynamic imports
- 🔄 **Debounced search** to reduce API calls
- 💾 **LocalStorage persistence** for cart/wishlist

---

## ♿ Accessibility

- ✅ Semantic HTML structure
- ✅ ARIA labels on interactive elements
- ✅ Keyboard navigation support
- ✅ Focus indicators
- ✅ Screen reader friendly

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**

⭐ Star this repo if you found it helpful!

</div>
