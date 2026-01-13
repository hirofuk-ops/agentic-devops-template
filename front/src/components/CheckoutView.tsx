import { useState } from 'react'
import { Product, CartItem } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ArrowLeft, CreditCard, CheckCircle } from '@phosphor-icons/react'
import { Separator } from '@/components/ui/separator'
import { toast } from 'sonner'

interface CheckoutViewProps {
  cart: CartItem[]
  products: Product[]
  onBack: () => void
  onComplete: (cardLastFour: string) => void
}

export function CheckoutView({ cart, products, onBack, onComplete }: CheckoutViewProps) {
  const [step, setStep] = useState<'payment' | 'processing' | 'complete'>('payment')
  const [cardNumber, setCardNumber] = useState('')
  const [cardName, setCardName] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')

  const cartItems = cart.map(item => ({
    ...item,
    product: products.find(p => p.id === item.productId)!
  })).filter(item => item.product)

  const total = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0)

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, '')
    const limited = cleaned.slice(0, 16)
    const formatted = limited.match(/.{1,4}/g)?.join(' ') || limited
    return formatted
  }

  const formatExpiry = (value: string) => {
    const cleaned = value.replace(/\D/g, '')
    if (cleaned.length >= 2) {
      return cleaned.slice(0, 2) + '/' + cleaned.slice(2, 4)
    }
    return cleaned
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!cardNumber || !cardName || !expiry || !cvv) {
      toast.error('Please fill in all fields')
      return
    }

    if (cardNumber.replace(/\s/g, '').length !== 16) {
      toast.error('Please enter a valid card number')
      return
    }

    if (cvv.length !== 3) {
      toast.error('Please enter a valid CVV')
      return
    }

    setStep('processing')

    setTimeout(() => {
      setStep('complete')
      const lastFour = cardNumber.replace(/\s/g, '').slice(-4)
      setTimeout(() => {
        onComplete(lastFour)
      }, 2000)
    }, 1500)
  }

  if (step === 'processing') {
    return (
      <div className="container mx-auto px-6 lg:px-12 py-8 lg:py-12">
        <div className="max-w-2xl mx-auto text-center py-16">
          <div className="w-20 h-20 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">Processing Payment...</h2>
          <p className="text-muted-foreground">Please wait while we process your transaction</p>
        </div>
      </div>
    )
  }

  if (step === 'complete') {
    return (
      <div className="container mx-auto px-6 lg:px-12 py-8 lg:py-12">
        <div className="max-w-2xl mx-auto text-center py-16">
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={48} className="text-green-400" weight="fill" />
          </div>
          <h2 className="text-4xl font-bold mb-4">Payment Successful!</h2>
          <p className="text-muted-foreground text-lg mb-8">
            Thank you for your purchase. Your order has been confirmed.
          </p>
          <div className="bg-card rounded-lg p-6 border border-border mb-6">
            <div className="space-y-2 text-sm">
              {cartItems.map(item => (
                <div key={item.productId} className="flex justify-between">
                  <span>{item.product.name} x{item.quantity}</span>
                  <span className="font-mono">¥{(item.product.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
              <Separator className="my-3" />
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="font-mono text-primary">¥{total.toLocaleString()}</span>
              </div>
            </div>
          </div>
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
        Back to Cart
      </Button>

      <h1 className="text-4xl font-bold mb-8 tracking-tight">Checkout</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-card rounded-lg p-6 lg:p-8 border border-border">
            <div className="flex items-center gap-3 mb-6">
              <CreditCard size={28} className="text-primary" />
              <h2 className="text-2xl font-bold">Payment Information</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="cardNumber">Card Number</Label>
                <Input
                  id="cardNumber"
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                  className="font-mono"
                />
              </div>

              <div>
                <Label htmlFor="cardName">Cardholder Name</Label>
                <Input
                  id="cardName"
                  type="text"
                  placeholder="JOHN DOE"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value.toUpperCase())}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="expiry">Expiry Date</Label>
                  <Input
                    id="expiry"
                    type="text"
                    placeholder="MM/YY"
                    value={expiry}
                    onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                    className="font-mono"
                    maxLength={5}
                  />
                </div>
                <div>
                  <Label htmlFor="cvv">CVV</Label>
                  <Input
                    id="cvv"
                    type="text"
                    placeholder="123"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                    className="font-mono"
                    maxLength={3}
                  />
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full glow-on-hover text-lg mt-8"
              >
                <CreditCard size={24} className="mr-2" />
                Pay ¥{total.toLocaleString()}
              </Button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-card rounded-lg p-6 border border-border sticky top-24">
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

            <div className="space-y-3 mb-6">
              {cartItems.map(item => (
                <div key={item.productId} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {item.product.name} x{item.quantity}
                  </span>
                  <span className="font-mono">
                    ¥{(item.product.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
              <Separator className="my-3" />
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
          </div>
        </div>
      </div>
    </div>
  )
}
