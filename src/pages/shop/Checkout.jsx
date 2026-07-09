import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { ShoppingBag, MessageSquare, CheckCircle2 } from 'lucide-react'
import { useCartStore } from '../../store/useCartStore'
import { supabase } from '../../lib/supabase'
import { toast } from 'react-hot-toast'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'

const Checkout = () => {
  const { items, getTotal, clearCart } = useCartStore()
  const total = getTotal()
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderSuccess, setOrderSuccess] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm()

  const generateWhatsAppMessage = (data, orderItems) => {
    const itemsList = orderItems.map(item => `- ${item.name} (x${item.quantity})`).join('\n')
    const message = `Hello, I placed an order:\n\nCustomer: ${data.fullName}\nPhone: ${data.phone}\nAddress: ${data.address}\n\nItems:\n${itemsList}\n\nTotal: R ${total.toLocaleString()}\n\nNotes: ${data.notes || 'None'}\n\nPlease confirm availability.`
    return encodeURIComponent(message)
  }

  const onSubmit = async (data) => {
    if (items.length === 0) return

    setIsSubmitting(true)
    try {
      // 1. Create order in Supabase
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
          customer_name: data.fullName,
          phone: data.phone,
          address: data.address,
          notes: data.notes,
          total_price: total,
          status: 'Pending'
        })
        .select()
        .single()

      if (orderError) throw orderError

      // 2. Create order items
      const orderItems = items.map(item => ({
        order_id: order.id,
        product_id: item.id,
        quantity: item.quantity,
        price: item.price
      }))

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems)

      if (itemsError) throw itemsError

      // 3. Success
      setOrderSuccess(true)
      const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '27123456789'
      const message = generateWhatsAppMessage(data, items)
      
      // Open WhatsApp
      window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank')
      
      clearCart()
      toast.success('Order placed successfully!')
    } catch (error) {
      console.error('Checkout error:', error)
      toast.error('Failed to place order. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (orderSuccess) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 size={40} className="text-green-600" />
        </div>
        <h2 className="text-3xl font-serif font-bold mb-4">Order Received!</h2>
        <p className="text-muted-foreground mb-8 text-center max-w-md">
          Thank you for choosing PERFUM. Your order has been saved and the WhatsApp chat has been opened. Please send the message to finalize your order.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button onClick={() => navigate('/shop')} variant="outline">
            CONTINUE SHOPPING
          </Button>
          <Button onClick={() => navigate('/')}>
            RETURN HOME
          </Button>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    navigate('/shop')
    return null
  }

  return (
    <div className="bg-white min-h-screen pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <h1 className="text-4xl font-serif font-bold mb-12">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form Section */}
          <div>
            <h2 className="text-xl font-serif font-bold mb-8">Delivery Details</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <Input
                label="Full Name"
                placeholder="Enter your full name"
                {...register('fullName', { required: 'Full name is required' })}
                error={errors.fullName?.message}
              />
              <Input
                label="WhatsApp Number"
                placeholder="e.g. 082 123 4567"
                {...register('phone', { required: 'WhatsApp number is required' })}
                error={errors.phone?.message}
              />
              <div className="w-full">
                <label className="block text-sm font-medium text-primary mb-1">Delivery Address</label>
                <textarea
                  className="w-full px-4 py-2 bg-white border border-zinc-200 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all duration-200 h-32"
                  placeholder="Enter your full delivery address"
                  {...register('address', { required: 'Address is required' })}
                ></textarea>
                {errors.address && <p className="mt-1 text-xs text-red-500">{errors.address.message}</p>}
              </div>
              <Input
                label="Additional Notes (Optional)"
                placeholder="Gate code, delivery instructions, etc."
                {...register('notes')}
              />

              <div className="pt-8">
                <Button
                  type="submit"
                  className="w-full py-4 flex items-center justify-center gap-3"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    'Processing...'
                  ) : (
                    <>
                      <MessageSquare size={20} />
                      PLACE ORDER VIA WHATSAPP
                    </>
                  )}
                </Button>
                <p className="mt-4 text-xs text-center text-zinc-500">
                  By placing an order, you will be redirected to WhatsApp to confirm your details with our team.
                </p>
              </div>
            </form>
          </div>

          {/* Summary Section */}
          <div>
            <div className="bg-muted p-8 lg:sticky lg:top-32">
              <h2 className="text-xl font-serif font-bold mb-8">Your Order</h2>
              <div className="space-y-4 mb-8">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-3">
                      <span className="font-bold">{item.quantity}x</span>
                      <span>{item.name}</span>
                    </div>
                    <span className="font-medium">R {(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>
              
              <div className="pt-4 border-t border-zinc-200 flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>R {total.toLocaleString()}</span>
              </div>

              <div className="mt-8 p-4 bg-white border border-accent/20 rounded-sm">
                <div className="flex gap-3">
                  <ShoppingBag className="text-accent flex-shrink-0" size={20} />
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider mb-1">Final Step</h4>
                    <p className="text-xs text-zinc-600 leading-relaxed">
                      After clicking the button, WhatsApp will open with your order details pre-filled. Just hit send!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
