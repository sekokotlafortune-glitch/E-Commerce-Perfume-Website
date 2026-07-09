import { useState, useEffect } from 'react'
import { Plus, Search, Edit2, Trash2, Package } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { toast } from 'react-hot-toast'
import Button from '../../components/ui/Button'

const Products = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setProducts(data || [])
    } catch (error) {
      console.error('Error fetching products:', error)
      // Mock data for dev
      setProducts([
        { id: 1, name: 'Sauvage', brand: 'Dior', price: 1850, category: 'Fresh', stock: 15, size_ml: 100 },
        { id: 2, name: 'Bleu de Chanel', brand: 'Chanel', price: 2100, category: 'Woody', stock: 8, size_ml: 100 }
      ])
    } finally {
      setLoading(false)
    }
  }

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.brand.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="relative w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
          <input
            type="text"
            placeholder="Search products..."
            className="w-full pl-10 pr-4 py-2 border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent/50"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button className="flex items-center gap-2">
          <Plus size={18} />
          ADD PRODUCT
        </Button>
      </div>

      <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-zinc-50 border-b border-zinc-200">
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-zinc-500">Product</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-zinc-500">Category</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-zinc-500">Price</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-zinc-500">Stock</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-zinc-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200">
            {loading ? (
              [...Array(3)].map((_, i) => (
                <tr key={i} className="animate-pulse">
                  <td colSpan="5" className="px-6 py-4"><div className="h-4 bg-zinc-100 rounded w-full"></div></td>
                </tr>
              ))
            ) : filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-zinc-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-zinc-100 rounded overflow-hidden flex-shrink-0">
                        {product.image_url ? (
                          <img src={product.image_url} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-zinc-400">
                            <Package size={20} />
                          </div>
                        )}
                      </div>
                      <div>
                        <div className="text-sm font-bold">{product.name}</div>
                        <div className="text-xs text-zinc-500">{product.brand} • {product.size_ml}ml</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-500">{product.category}</td>
                  <td className="px-6 py-4 text-sm font-bold">R {product.price?.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`text-sm ${product.stock < 10 ? 'text-red-600 font-bold' : 'text-zinc-600'}`}>
                      {product.stock} units
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-zinc-400 hover:text-primary transition-colors">
                        <Edit2 size={18} />
                      </button>
                      <button className="p-2 text-zinc-400 hover:text-red-500 transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="px-6 py-12 text-center text-zinc-500">
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Products
