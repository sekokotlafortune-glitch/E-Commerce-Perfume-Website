import { Link } from 'react-router-dom'
import { ShoppingCart, Eye } from 'lucide-react'
import { useCartStore } from '../../store/useCartStore'
import { toast } from 'react-hot-toast'
import Button from '../ui/Button'

const ProductCard = ({ product }) => {
  const addItem = useCartStore((state) => state.addItem)

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product)
    toast.success(`${product.name} added to cart`)
  }

  return (
    <div className="group relative bg-white">
      <Link to={`/product/${product.id}`} className="block overflow-hidden aspect-[4/5] bg-zinc-100 relative">
        <img
          src={product.image_url || 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800'}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <div className="flex space-x-2">
            <button
              onClick={handleAddToCart}
              className="bg-white text-primary p-3 rounded-full hover:bg-accent hover:text-white transition-colors shadow-lg"
              title="Add to Cart"
            >
              <ShoppingCart size={20} />
            </button>
          </div>
        </div>
        {product.featured && (
          <div className="absolute top-4 left-4 bg-accent text-white px-3 py-1 text-[10px] font-bold tracking-widest uppercase">
            Featured
          </div>
        )}
      </Link>
      
      <div className="mt-6 text-center">
        <p className="text-[10px] text-zinc-400 font-bold tracking-[0.2em] uppercase mb-1">
          {product.brand}
        </p>
        <h3 className="text-lg font-serif mb-2 group-hover:text-accent transition-colors">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="text-zinc-900 font-medium">
          R {product.price?.toLocaleString()}
        </p>
      </div>
    </div>
  )
}

export default ProductCard
