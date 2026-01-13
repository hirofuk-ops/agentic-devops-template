import { Product } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, ShoppingCart } from '@phosphor-icons/react'
import { Separator } from '@/components/ui/separator'

interface ProductDetailProps {
  product: Product
  onBack: () => void
  onAddToCart: (product: Product) => void
}

export function ProductDetail({ product, onBack, onAddToCart }: ProductDetailProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-500/20 text-green-300 border-green-500/30'
      case 'coming-soon':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30'
      case 'sold-out':
        return 'bg-gray-500/20 text-gray-300 border-gray-500/30'
      default:
        return 'bg-muted text-muted-foreground'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'available':
        return 'Available Now'
      case 'coming-soon':
        return 'Coming Soon'
      case 'sold-out':
        return 'Sold Out'
      default:
        return status
    }
  }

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

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="aspect-square rounded-lg overflow-hidden bg-secondary border border-border">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col">
          <div className="mb-6">
            <div className="flex items-start justify-between gap-4 mb-4">
              <h1 className="text-4xl lg:text-5xl font-bold tracking-tight">
                {product.name}
              </h1>
              <Badge className={getStatusColor(product.status)}>
                {getStatusLabel(product.status)}
              </Badge>
            </div>
            <div className="font-mono text-3xl font-semibold text-primary">
              ¥{product.price.toLocaleString()}
            </div>
          </div>

          <Separator className="my-6" />

          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-3">Description</h2>
            <p className="text-muted-foreground leading-relaxed">
              {product.description}
            </p>
          </div>

          {product.details && (
            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-3">Details</h2>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {product.details}
              </p>
            </div>
          )}

          <div className="mb-8">
            <h2 className="text-lg font-semibold mb-3">Tags</h2>
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          <div className="mt-auto">
            <Button
              size="lg"
              className="w-full glow-on-hover text-lg"
              disabled={product.status !== 'available'}
              onClick={() => onAddToCart(product)}
            >
              <ShoppingCart size={24} className="mr-2" />
              {product.status === 'available' ? 'Add to Cart' : 'Not Available'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
