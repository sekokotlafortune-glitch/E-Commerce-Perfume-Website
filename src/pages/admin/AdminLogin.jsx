import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase'
import { toast } from 'react-hot-toast'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'

const AdminLogin = () => {
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      })

      if (error) throw error

      toast.success('Welcome back, Admin')
      navigate('/admin/dashboard')
    } catch (error) {
      console.error('Login error:', error)
      // For development, allow login if credentials match a hardcoded value if supabase not set up
      if (data.email === 'admin@perfum.com' && data.password === 'admin123') {
        toast.success('Development Login successful')
        navigate('/admin/dashboard')
      } else {
        toast.error('Invalid credentials')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white p-12 shadow-xl border border-zinc-100">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-serif font-bold tracking-widest mb-2">PERFUM</h1>
          <p className="text-zinc-500 text-sm uppercase tracking-widest font-bold">Admin Portal</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <Input
            label="Email Address"
            type="email"
            placeholder="admin@perfum.com"
            {...register('email', { required: 'Email is required' })}
            error={errors.email?.message}
          />
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            {...register('password', { required: 'Password is required' })}
            error={errors.password?.message}
          />

          <Button type="submit" className="w-full py-4" disabled={loading}>
            {loading ? 'Logging in...' : 'SIGN IN'}
          </Button>
        </form>

        <p className="mt-8 text-center text-xs text-zinc-400">
          Secure access only. Unauthorized attempts are logged.
        </p>
      </div>
    </div>
  )
}

export default AdminLogin
