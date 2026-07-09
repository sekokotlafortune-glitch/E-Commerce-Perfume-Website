import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ShoppingCart, ArrowLeft, Shield, Truck, RotateCcw, Star } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useCartStore } from '../../store/useCartStore'
import { toast } from 'react-hot-toast'
import Button from '../../components/ui/Button'

const ProductDetails = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const addItem = useCartStore((state) => state.addItem)

  useEffect(() => {
    fetchProduct()
  }, [id])

  const fetchProduct = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single()

      if (error) throw error
      setProduct(data)
    } catch (error) {
      console.error('Error fetching product:', error)
      // Mock fallback
      setProduct({
        id: id,
        name: 'Sauvage',
        brand: 'Dior',
        price: 1850,
        description: 'A radically fresh composition, dictated by a name that has the ring of a manifesto. That was the way François Demachy, Dior Perfumer-Creator, wanted it: raw and noble all at once.',
        image_url: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800',
        size_ml: 100,
        category: 'Fresh',
        longevity: 'Long-lasting (8-10 hours)',
        occasion: 'Versatile, great for evening',
        top_notes: ['Reggio Bergamot', 'Pepper'],
        middle_notes: ['Sichuan Pepper', 'Lavender', 'Pink Pepper', 'Vetiver'],
        base_notes: ['Ambroxan', 'Cedar', 'Labdanum']
      })
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = () => {
    addItem(product)
    toast.success(`${product.name} added to cart`)
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  if (!product) return <div className="min-h-screen flex items-center justify-center text-center py-24">Product not found.</div>

  return (
    <div className="bg-white min-h-screen pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Link to="/shop" className="inline-flex items-center text-sm text-zinc-500 hover:text-primary mb-12 group">
          <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" />
          BACK TO SHOP
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Image Section */}
          <div className="bg-zinc-100 aspect-[4/5] overflow-hidden">
            <img
              src={product.image_url || 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800'}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details Section */}
          <div className="flex flex-col">
            <p className="text-accent font-bold tracking-[0.2em] uppercase mb-2">{product.brand}</p>
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-8">
              <span className="text-2xl font-medium">R {product.price?.toLocaleString()}</span>
              <span className="text-zinc-400">|</span>
              <span className="text-zinc-500">{product.size_ml}ml</span>
            </div>

            <p className="text-zinc-600 leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Features/Notes Grid */}
            <div className="grid grid-cols-2 gap-8 mb-12 border-t border-b border-zinc-100 py-8">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-primary mb-3">Longevity</h3>
                <p className="text-sm text-zinc-500">{product.longevity || 'N/A'}</p>
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-primary mb-3">Best For</h3>
                <p className="text-sm text-zinc-500">{product.occasion || 'N/A'}</p>
              </div>
              {product.top_notes && (
                <div className="col-span-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-primary mb-3">Fragrance Notes</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.top_notes.map((note) => (
                      <span key={note} className="px-3 py-1 bg-muted text-[11px] font-medium rounded-full">
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Button onClick={handleAddToCart} size="lg" className="w-full sm:w-auto mb-8">
              <ShoppingCart size={20} className="mr-3" />
              ADD TO CART
            </Button>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-zinc-100">
              <div className="flex items-center gap-3">
                <Shield size={20} className="text-accent" />
                <span className="text-[11px] font-bold uppercase tracking-tight">100% Authentic</span>
              </div>
              <div className="flex items-center gap-3">
                <Truck size={20} className="text-accent" />
                <span className="text-[11px] font-bold uppercase tracking-tight">Express Shipping</span>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw size={20} className="text-accent" />
                <span className="text-[11px] font-bold uppercase tracking-tight">Secure WhatsApp Ordering</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
