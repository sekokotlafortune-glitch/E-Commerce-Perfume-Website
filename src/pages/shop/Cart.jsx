import { Link } from 'react-router-dom'
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react'
import { useCartStore } from '../../store/useCartStore'
import Button from '../../components/ui/Button'

const Cart = () => {
  const { items, updateQuantity, removeItem, getTotal } = useCartStore()
  const total = getTotal()

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
        <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
          <ShoppingBag size={32} className="text-zinc-400" />
        </div>
        <h2 className="text-3xl font-serif font-bold mb-4">Your cart is empty</h2>
        <p className="text-muted-foreground mb-8 text-center max-w-md">
          Looks like you haven't added any luxury fragrances to your collection yet.
        </p>
        <Button as={Link} to="/shop">
          START SHOPPING
        </Button>
      </div>
    )
  }

  return (
    <div className="bg-white min-h-screen pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <h1 className="text-4xl font-serif font-bold mb-12">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-8">
            {items.map((item) => (
              <div key={item.id} className="flex gap-6 pb-8 border-b border-zinc-100">
                <div className="w-24 h-32 bg-zinc-100 flex-shrink-0 overflow-hidden">
                  <img
                    src={item.image_url || 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=800'}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-grow flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="text-[10px] font-bold text-accent uppercase tracking-widest mb-1">{item.brand}</p>
                      <h3 className="text-lg font-serif font-bold">{item.name}</h3>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-zinc-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  
                  <p className="text-sm text-zinc-500 mb-4">{item.size_ml}ml</p>
                  
                  <div className="mt-auto flex justify-between items-end">
                    <div className="flex items-center border border-zinc-200">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 hover:bg-zinc-50 transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-10 text-center text-sm font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 hover:bg-zinc-50 transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <p className="font-medium text-lg">R {(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-muted p-8 sticky top-32">
              <h2 className="text-xl font-serif font-bold mb-8">Order Summary</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-zinc-600">
                  <span>Subtotal</span>
                  <span>R {total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-zinc-600">
                  <span>Shipping</span>
                  <span className="text-accent font-bold uppercase text-xs">Calculated at checkout</span>
                </div>
                <div className="pt-4 border-t border-zinc-200 flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>R {total.toLocaleString()}</span>
                </div>
              </div>

              <Button as={Link} to="/checkout" className="w-full mb-4">
                PROCEED TO CHECKOUT
              </Button>
              
              <Link to="/shop" className="block text-center text-sm text-zinc-500 hover:text-primary transition-colors">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
