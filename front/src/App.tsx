import { useState, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { Product, CartItem } from '@/lib/types'
import { Navigation } from '@/components/Navigation'
import { ProductCatalog } from '@/components/ProductCatalog'
import { ProductDetail } from '@/components/ProductDetail'
import { CartView } from '@/components/CartView'
import { CheckoutView } from '@/components/CheckoutView'
import { AboutUs } from '@/components/AboutUs'
import { AdminPanel } from '@/components/AdminPanel'
import { Toaster } from '@/components/ui/sonner'
import { toast } from 'sonner'

type View = 'home' | 'detail' | 'cart' | 'checkout' | 'about' | 'admin'

function App() {
  const [products, setProducts] = useKV<Product[]>('products', [])
  const [cart, setCart] = useKV<CartItem[]>('cart', [])
  const [currentView, setCurrentView] = useState<View>('home')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  // Seed some sample products on first load when KV is empty
  useEffect(() => {
    if (!products || products.length === 0) {
      const sampleProducts: Product[] = [
        {
          id: 'p1',
          name: 'EarFit Pro',
          description: 'Wireless earbuds with adaptive noise cancellation.',
          image: `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="100%" height="100%" fill="#eef2ff"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#003044" font-size="20">EarFit Pro</text></svg>`,
          status: 'available',
          tags: ['audio', 'wearable'],
          price: 12900,
          details: 'Long battery life and premium sound.'
        },
        {
          id: 'p2',
          name: 'VisionBand',
          description: 'Smart eyewear with AR overlays for navigation.',
          image: `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="100%" height="100%" fill="#fff7ed"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#aa4444" font-size="20">VisionBand</text></svg>`,
          status: 'coming-soon',
          tags: ['ar', 'wearable'],
          price: 45900,
          details: 'Seamless AR integration for everyday tasks.'
        },
        {
          id: 'p3',
          name: 'HomeBot',
          description: 'Autonomous home assistant robot for chores.',
          image: `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="100%" height="100%" fill="#ecfdf5"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#002733" font-size="20">HomeBot</text></svg>`,
          status: 'available',
          tags: ['robotics', 'home'],
          price: 129000,
          details: 'Reliable helper for everyday household tasks.'
        }
      ]

      setProducts(sampleProducts)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const cartItemCount = (cart || []).reduce((sum, item) => sum + item.quantity, 0)

  const handleNavigate = (view: View) => {
    setCurrentView(view)
    window.scrollTo(0, 0)
  }

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product)
    setCurrentView('detail')
  }

  const handleAddToCart = (product: Product) => {
    setCart((currentCart) => {
      const items = currentCart || []
      const existingItem = items.find(item => item.productId === product.id)
      if (existingItem) {
        toast.success(`Added another ${product.name} to cart`)
        return items.map(item =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      } else {
        toast.success(`${product.name} added to cart`)
        return [...items, { productId: product.id, quantity: 1 }]
      }
    })
  }

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) return
    setCart((currentCart) => {
      const items = currentCart || []
      return items.map(item =>
        item.productId === productId ? { ...item, quantity } : item
      )
    })
  }

  const handleRemoveItem = (productId: string) => {
    setCart((currentCart) => {
      const items = currentCart || []
      return items.filter(item => item.productId !== productId)
    })
    toast.success('Item removed from cart')
  }

  const handleCheckout = () => {
    setCurrentView('checkout')
  }

  const handleCheckoutComplete = (_cardLastFour: string) => {
    setCart([])
    setTimeout(() => {
      toast.success('Order complete! Redirecting to home...')
      setCurrentView('home')
    }, 2000)
  }

  const handleAddProduct = (product: Omit<Product, 'id'>) => {
    const newProduct = {
      ...product,
      id: Date.now().toString()
    }
    setProducts((currentProducts) => [...(currentProducts || []), newProduct])
  }

  const handleUpdateProduct = (id: string, updates: Partial<Product>) => {
    setProducts((currentProducts) => {
      const items = currentProducts || []
      return items.map(p => (p.id === id ? { ...p, ...updates } : p))
    })
  }

  const handleDeleteProduct = (id: string) => {
    setProducts((currentProducts) => (currentProducts || []).filter(p => p.id !== id))
    setCart((currentCart) => (currentCart || []).filter(item => item.productId !== id))
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation
        currentView={currentView}
        onNavigate={handleNavigate}
        cartItemCount={cartItemCount}
      />

      {currentView === 'home' && (
        <ProductCatalog
          products={products || []}
          onViewDetails={handleViewDetails}
          onAddToCart={handleAddToCart}
        />
      )}

      {currentView === 'detail' && selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onBack={() => setCurrentView('home')}
          onAddToCart={handleAddToCart}
        />
      )}

      {currentView === 'cart' && (
        <CartView
          cart={cart || []}
          products={products || []}
          onBack={() => setCurrentView('home')}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onCheckout={handleCheckout}
        />
      )}

      {currentView === 'checkout' && (
        <CheckoutView
          cart={cart || []}
          products={products || []}
          onBack={() => setCurrentView('cart')}
          onComplete={handleCheckoutComplete}
        />
      )}

      {currentView === 'about' && <AboutUs />}

      {currentView === 'admin' && (
        <AdminPanel
          products={products || []}
          onAddProduct={handleAddProduct}
          onUpdateProduct={handleUpdateProduct}
          onDeleteProduct={handleDeleteProduct}
        />
      )}

      <Toaster position="top-center" />
    </div>
  )
}

export default App