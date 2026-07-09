import { Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from './components/layout/MainLayout'
import AdminLayout from './components/layout/AdminLayout'
import Home from './pages/shop/Home'
import Shop from './pages/shop/Shop'
import ProductDetails from './pages/shop/ProductDetails'
import Cart from './pages/shop/Cart'
import Checkout from './pages/shop/Checkout'
import AdminLogin from './pages/admin/AdminLogin'
import Orders from './pages/admin/Orders'
import Products from './pages/admin/Products'
import Dashboard from './pages/admin/Dashboard'

// Placeholder components for missing admin pages
const Analytics = () => <div className="p-8">Analytics Dashboard (Coming Soon)</div>
const Settings = () => <div className="p-8">Admin Settings (Coming Soon)</div>

function App() {
  return (
    <Routes>
      {/* Customer Routes */}
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="product/:id" element={<ProductDetails />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="about" element={<div className="p-24 text-center font-serif text-4xl">Our Story</div>} />
        <Route path="contact" element={<div className="p-24 text-center font-serif text-4xl">Contact Us</div>} />
      </Route>

      {/* Admin Login */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Admin Protected Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="orders" element={<Orders />} />
        <Route path="products" element={<Products />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  )
}

export default App
