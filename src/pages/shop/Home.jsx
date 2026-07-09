import { Link } from 'react-router-dom'
import { ArrowRight, Star, ShieldCheck, Zap } from 'lucide-react'
import Button from '../../components/ui/Button'
import ProductCard from '../../components/common/ProductCard'
import { motion } from 'framer-motion'

const Home = () => {
  // Mock featured products
  const featuredProducts = [
    { id: 1, name: 'Sauvage', brand: 'Dior', price: 1850, featured: true },
    { id: 2, name: 'Bleu de Chanel', brand: 'Chanel', price: 2100, featured: true },
    { id: 3, name: 'Aventus', brand: 'Creed', price: 5400, featured: true },
    { id: 4, name: 'Oud Wood', brand: 'Tom Ford', price: 4200, featured: true },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=2000"
            alt="Luxury Perfume"
            className="w-full h-full object-cover opacity-60"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <p className="text-accent font-bold tracking-[0.3em] uppercase mb-4">Discover Your Signature</p>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
              The Essence of <br /> Pure Luxury
            </h1>
            <p className="text-zinc-300 text-lg mb-8 max-w-lg">
              Explore our curated collection of the world's finest fragrances. Crafted for those who appreciate the extraordinary.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button as={Link} to="/shop" variant="accent" size="lg" className="px-10">
                SHOP COLLECTION
              </Button>
              <Button as={Link} to="/about" variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-black">
                OUR STORY
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <p className="text-accent font-bold tracking-widest uppercase text-xs mb-2">Curated Selection</p>
              <h2 className="text-4xl font-serif font-bold">Featured Fragrances</h2>
            </div>
            <Link to="/shop" className="text-primary font-medium flex items-center gap-2 hover:text-accent transition-colors">
              View All <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-serif font-bold mb-16">The Perfum Experience</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-white flex items-center justify-center mb-6 shadow-sm">
                <ShieldCheck className="text-accent" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase tracking-wider">Authentic Only</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                We guarantee 100% authenticity on every bottle in our collection. Directly sourced from official distributors.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-white flex items-center justify-center mb-6 shadow-sm">
                <Star className="text-accent" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase tracking-wider">Expert Curation</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Our specialists select only the most exceptional scents based on longevity, sillage, and composition.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-white flex items-center justify-center mb-6 shadow-sm">
                <Zap className="text-accent" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase tracking-wider">Express Delivery</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Fast and secure shipping across South Africa. Your signature scent delivered with care to your doorstep.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-black text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 hidden lg:block">
          <img
            src="https://images.unsplash.com/photo-1563170351-be82bc888bb4?auto=format&fit=crop&q=80&w=1000"
            alt="Perfume bottle"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-lg">
            <h2 className="text-4xl font-serif font-bold mb-6">Can't decide?</h2>
            <p className="text-zinc-400 mb-8 text-lg">
              Our fragrance experts are available via WhatsApp to help you find the perfect scent for any occasion.
            </p>
            <Button
              onClick={() => window.open('https://wa.me/27693040013', '_blank')}
              variant="accent"
              size="lg"
              className="w-full sm:w-auto"
            >
              CHAT WITH AN EXPERT
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
