import { Product, CartItem } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Trash, Plus, Minus, CreditCard } from '@phosphor-icons/react'
import { Separator } from '@/components/ui/separator'

interface CartViewProps {
  cart: CartItem[]
  products: Product[]
  onBack: () => void
  onUpdateQuantity: (productId: string, quantity: number) => void
  onRemoveItem: (productId: string) => void
  onCheckout: () => void
}

export function CartView({ cart, products, onBack, onUpdateQuantity, onRemoveItem, onCheckout }: CartViewProps) {
  const cartItems = cart.map(item => ({
    ...item,
    product: products.find(p => p.id === item.productId)!
  })).filter(item => item.product)

  const total = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0)

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-6 lg:px-12 py-8 lg:py-12">
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-6 -ml-4"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Products
        </Button>

        <div className="text-center py-16">
          <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
          <p className="text-muted-foreground mb-6">Start adding some amazing products!</p>
          <Button onClick={onBack}>Browse Products</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-6 lg:px-12 py-8 lg:py-12">
      <Button
        variant="ghost"
        onClick={onBack}
        className="mb-6 -ml-4"
      >
        <ArrowLeft size={20} className="mr-2" />
        Continue Shopping
      </Button>

      <h1 className="text-4xl font-bold mb-8 tracking-tight">Shopping Cart</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map(item => (
            <div key={item.productId} className="bg-card rounded-lg p-6 border border-border">
              <div className="flex gap-4">
                <div className="w-24 h-24 rounded-lg overflow-hidden bg-secondary flex-shrink-0">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-semibold mb-2">{item.product.name}</h3>
                  <p className="text-muted-foreground text-sm mb-3 line-clamp-1">
                    {item.product.description}
                  </p>
                  <div className="font-mono text-lg font-semibold text-primary">
                    ¥{item.product.price.toLocaleString()}
                  </div>
                </div>
              </div>

              <Separator className="my-4" />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => onUpdateQuantity(item.productId, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                  >
                    <Minus size={16} />
                  </Button>
                  <span className="w-12 text-center font-semibold">{item.quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => onUpdateQuantity(item.productId, item.quantity + 1)}
                  >
                    <Plus size={16} />
                  </Button>
                </div>

                <div className="flex items-center gap-4">
                  <div className="font-mono text-xl font-semibold">
                    ¥{(item.product.price * item.quantity).toLocaleString()}
                  </div>
                  <Button
                    variant="destructive"
                    size="icon"
                    onClick={() => onRemoveItem(item.productId)}
                  >
                    <Trash size={18} />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-card rounded-lg p-6 border border-border sticky top-24">
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal ({cart.length} items)</span>
                <span className="font-mono">¥{total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span className="font-mono">Free</span>
              </div>
              <Separator />
              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>
                <span className="font-mono text-primary">¥{total.toLocaleString()}</span>
              </div>
            </div>

            <Button
              size="lg"
              className="w-full glow-on-hover text-lg"
              onClick={onCheckout}
            >
              <CreditCard size={24} className="mr-2" />
              Proceed to Checkout
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
