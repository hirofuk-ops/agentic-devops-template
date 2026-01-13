import { Product } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ShoppingCart } from '@phosphor-icons/react'

interface ProductCardProps {
  product: Product
  onViewDetails: (product: Product) => void
  onAddToCart: (product: Product) => void
}

export function ProductCard({ product, onViewDetails, onAddToCart }: ProductCardProps) {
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
        return 'Available'
      case 'coming-soon':
        return 'Coming Soon'
      case 'sold-out':
        return 'Sold Out'
      default:
        return status
    }
  }

  return (
    <div className="product-card bg-card rounded-lg overflow-hidden cursor-pointer group">
      <div onClick={() => onViewDetails(product)}>
        <div className="aspect-square overflow-hidden bg-secondary">
          {typeof product.image === 'string' && product.image.trim().startsWith('<svg') ? (
            <div
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              // eslint-disable-next-line react/no-danger
              dangerouslySetInnerHTML={{ __html: product.image }}
            />
          ) : (
            <img
              src={typeof product.image === 'string' ? product.image : undefined}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          )}
        </div>
        <div className="p-6">
          <div className="flex items-start justify-between gap-2 mb-3">
            <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
              {product.name}
            </h3>
            <Badge className={getStatusColor(product.status)}>
              {getStatusLabel(product.status)}
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
            {product.description}
          </p>
          <div className="flex items-center gap-2 flex-wrap mb-4">
            {product.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
          <div className="font-mono text-2xl font-semibold text-primary">
            ¥{product.price.toLocaleString()}
          </div>
        </div>
      </div>
      <div className="px-6 pb-6">
        <Button
          className="w-full glow-on-hover"
          disabled={product.status !== 'available'}
          onClick={(e) => {
            e.stopPropagation()
            onAddToCart(product)
          }}
        >
          <ShoppingCart size={18} className="mr-2" />
          Add to Cart
        </Button>
      </div>
    </div>
  )
}
