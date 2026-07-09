import { Link } from 'react-router-dom'
import { ShoppingCart, User, Search, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useCartStore } from '../../store/useCartStore'
import Button from '../ui/Button'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const itemCount = useCartStore((state) => state.getItemCount())

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-primary p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-serif font-bold tracking-widest text-primary">
              PERFUM
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <Link to="/" className="text-sm font-medium hover:text-accent transition-colors">HOME</Link>
            <Link to="/shop" className="text-sm font-medium hover:text-accent transition-colors">SHOP</Link>
            <Link to="/about" className="text-sm font-medium hover:text-accent transition-colors">ABOUT</Link>
            <Link to="/contact" className="text-sm font-medium hover:text-accent transition-colors">CONTACT</Link>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <button className="hidden sm:block text-primary hover:text-accent p-2">
              <Search size={20} />
            </button>
            <Link to="/admin/login" className="hidden sm:block text-primary hover:text-accent p-2">
              <User size={20} />
            </Link>
            <Link to="/cart" className="relative text-primary hover:text-accent p-2">
              <ShoppingCart size={20} />
              {itemCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-[10px] font-bold leading-none text-white bg-accent rounded-full transform translate-x-1/2 -translate-y-1/2">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-zinc-100 animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" className="block px-3 py-2 text-base font-medium hover:text-accent">HOME</Link>
            <Link to="/shop" className="block px-3 py-2 text-base font-medium hover:text-accent">SHOP</Link>
            <Link to="/about" className="block px-3 py-2 text-base font-medium hover:text-accent">ABOUT</Link>
            <Link to="/contact" className="block px-3 py-2 text-base font-medium hover:text-accent">CONTACT</Link>
            <Link to="/admin/login" className="block px-3 py-2 text-base font-medium hover:text-accent">ADMIN LOGIN</Link>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
