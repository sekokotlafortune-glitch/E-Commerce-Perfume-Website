import { useState, useEffect } from 'react'
import { Search, SlidersHorizontal, ChevronDown } from 'lucide-react'
import ProductCard from '../../components/common/ProductCard'
import Input from '../../components/ui/Input'
import { supabase } from '../../lib/supabase'

const Shop = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [category, setCategory] = useState('All')
  const [sortBy, setSortBy] = useState('newest')

  const categories = ['All', 'Fresh', 'Woody', 'Floral', 'Oriental', 'Citrus']

  useEffect(() => {
    fetchProducts()
  }, [category, sortBy])

  const fetchProducts = async () => {
    setLoading(true)
    try {
      let query = supabase.from('products').select('*')

      if (category !== 'All') {
        query = query.eq('category', category)
      }

      if (sortBy === 'price-low') {
        query = query.order('price', { ascending: true })
      } else if (sortBy === 'price-high') {
        query = query.order('price', { ascending: false })
      } else {
        query = query.order('created_at', { ascending: false })
      }

      const { data, error } = await query

      if (error) throw error
      setProducts(data || [])
    } catch (error) {
      console.error('Error fetching products:', error)
      // Fallback to mock data if supabase is not set up
      setProducts([
        { id: 1, name: 'Sauvage', brand: 'Dior', price: 1850, category: 'Fresh', image_url: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800' },
        { id: 2, name: 'Bleu de Chanel', brand: 'Chanel', price: 2100, category: 'Woody', image_url: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=800' },
        { id: 3, name: 'Aventus', brand: 'Creed', price: 5400, category: 'Woody', image_url: 'https://images.unsplash.com/photo-1557170334-a9632e77c6e4?auto=format&fit=crop&q=80&w=800' },
        { id: 4, name: 'Oud Wood', brand: 'Tom Ford', price: 4200, category: 'Oriental', image_url: 'https://images.unsplash.com/photo-1588405748347-49d6d63edbc0?auto=format&fit=crop&q=80&w=800' },
      ])
    } finally {
      setLoading(false)
    }
  }

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.brand.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Header */}
      <div className="bg-muted py-16 border-b border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-serif font-bold mb-4">The Collection</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Discover our full range of luxury fragrances, curated for every style and occasion.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row gap-6 justify-between items-start mb-12">
          <div className="w-full md:w-96 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
            <input
              type="text"
              placeholder="Search by brand or name..."
              className="w-full pl-10 pr-4 py-2 border border-zinc-200 focus:border-accent outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-4 w-full md:w-auto">
            <div className="relative">
              <select
                className="appearance-none bg-white border border-zinc-200 px-4 py-2 pr-10 focus:border-accent outline-none cursor-pointer text-sm"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" size={16} />
            </div>

            <div className="relative">
              <select
                className="appearance-none bg-white border border-zinc-200 px-4 py-2 pr-10 focus:border-accent outline-none cursor-pointer text-sm"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" size={16} />
            </div>
          </div>
        </div>

        {/* Results Count */}
        <p className="mb-8 text-sm text-muted-foreground">
          Showing {filteredProducts.length} results
        </p>

        {/* Product Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[4/5] bg-zinc-100 mb-4"></div>
                <div className="h-4 bg-zinc-100 w-1/2 mx-auto mb-2"></div>
                <div className="h-6 bg-zinc-100 w-3/4 mx-auto mb-2"></div>
                <div className="h-4 bg-zinc-100 w-1/4 mx-auto"></div>
              </div>
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <h3 className="text-xl font-serif mb-2">No products found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Shop
