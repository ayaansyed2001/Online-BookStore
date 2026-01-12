# Book Store Frontend

A modern React frontend for the Book Store application built with Vite, React Router, and Tailwind CSS.

## Features

- 🔐 User Authentication (Login/Signup with JWT)
- 📚 Book Browsing with Filters (Category, Price Range)
- 🛒 Shopping Cart Management
- 📦 Order Management
- 🎨 Modern UI with Tailwind CSS
- 🔄 Automatic Token Refresh

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend server running on `http://localhost:8000`

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

## Running the Development Server

```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## Building for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## Project Structure

```
frontend/
├── src/
│   ├── components/       # All components (pages and reusable)
│   │   ├── Navbar.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── Home.jsx
│   │   ├── Books.jsx
│   │   ├── BookDetail.jsx
│   │   ├── Cart.jsx
│   │   ├── Orders.jsx
│   │   ├── OrderDetail.jsx
│   │   ├── Login.jsx
│   │   └── Signup.jsx
│   ├── context/          # React Context providers
│   │   └── AuthContext.jsx
│   ├── services/         # API services
│   │   └── api.js
│   ├── App.jsx           # Main app component
│   ├── main.jsx          # Entry point
│   └── index.css         # Global styles (simplified CSS)
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## API Integration

The frontend communicates with the Django backend through the following endpoints:

- **Authentication**: `/api/auth/`
- **Books**: `/api/books/`
- **Cart**: `/api/cart/`
- **Orders**: `/api/orders/`

The API service automatically handles:
- JWT token management
- Token refresh on expiration
- Request/response interceptors

## Configuration

The backend API URL is configured in `vite.config.js`. By default, it proxies `/api` requests to `http://localhost:8000`.

To change the backend URL, update the `proxy` configuration in `vite.config.js`.

## Features in Detail

### Authentication
- JWT-based authentication
- Automatic token refresh
- Protected routes for authenticated users
- Session persistence

### Book Browsing
- List all books
- Filter by category (Fiction, Non-Fiction, Academic)
- Filter by price range
- View book details

### Shopping Cart
- Add books to cart
- Update quantities
- Remove items
- View cart total

### Orders
- Place orders from cart
- View order history
- View order details
- Order status tracking

## Technologies Used

- **React 18** - UI library
- **React Router 6** - Routing
- **Vite** - Build tool
- **CSS** - Simple custom styling (beginner-friendly)
- **Axios** - HTTP client
- **JWT** - Authentication

## Code Style

The code is written in a beginner-friendly style:
- Simple function components
- Clear variable names
- Comments explaining what each section does
- Straightforward logic without complex patterns
- Custom CSS classes instead of complex Tailwind utilities

