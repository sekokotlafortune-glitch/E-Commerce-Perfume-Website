import { Link } from 'react-router-dom'
import { Instagram, Facebook, Twitter, Phone } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-2xl font-serif font-bold tracking-widest mb-6">PERFUM</h2>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
              Exquisite fragrances curated for the discerning individual. Experience the art of luxury perfumery.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-zinc-400 hover:text-accent transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-zinc-400 hover:text-accent transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-zinc-400 hover:text-accent transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold tracking-wider uppercase mb-6 text-accent">Quick Links</h3>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li><Link to="/shop" className="hover:text-white transition-colors">All Collections</Link></li>
              <li><Link to="/shop?category=Men" className="hover:text-white transition-colors">Men's Fragrances</Link></li>
              <li><Link to="/shop?category=Women" className="hover:text-white transition-colors">Women's Fragrances</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">Our Story</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-sm font-bold tracking-wider uppercase mb-6 text-accent">Customer Service</h3>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to="/shipping" className="hover:text-white transition-colors">Shipping & Returns</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold tracking-wider uppercase mb-6 text-accent">Get in Touch</h3>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li className="flex items-start space-x-3">
                <Phone size={18} className="text-accent flex-shrink-0" />
                <span>+27 69 304 0013</span>
              </li>
              <li className="text-sm leading-relaxed">
                Polokwane, Limpopo<br />
                South Africa
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-800 text-center text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} PERFUM Luxury Fragrances. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
