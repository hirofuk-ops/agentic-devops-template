import { useState, useMemo } from 'react'
import { Product, ProductStatus } from '@/lib/types'
import { ProductCard } from './ProductCard'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { FunnelSimple, X } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'

interface ProductCatalogProps {
  products: Product[]
  onViewDetails: (product: Product) => void
  onAddToCart: (product: Product) => void
}

export function ProductCatalog({ products, onViewDetails, onAddToCart }: ProductCatalogProps) {
  const [statusFilter, setStatusFilter] = useState<ProductStatus | 'all'>('all')
  const [selectedTags, setSelectedTags] = useState<string[]>([])

  const allTags = useMemo(() => {
    const tags = new Set<string>()
    products.forEach(product => {
      product.tags.forEach(tag => tags.add(tag))
    })
    return Array.from(tags).sort()
  }, [products])

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const statusMatch = statusFilter === 'all' || product.status === statusFilter
      const tagsMatch = selectedTags.length === 0 || selectedTags.some(tag => product.tags.includes(tag))
      return statusMatch && tagsMatch
    })
  }, [products, statusFilter, selectedTags])

  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    )
  }

  const clearFilters = () => {
    setStatusFilter('all')
    setSelectedTags([])
  }

  return (
    <div className="container mx-auto px-6 lg:px-12 py-8 lg:py-12">
      <div className="mb-8 lg:mb-12">
        <h1 className="text-4xl lg:text-5xl font-bold mb-4 tracking-tight">
          Future Tech Collection
        </h1>
        <p className="text-muted-foreground text-lg">
          Discover cutting-edge products from tomorrow
        </p>
      </div>

      <div className="mb-8 bg-card rounded-lg p-6 border border-border">
        <div className="flex items-center gap-3 mb-4">
          <FunnelSimple size={20} className="text-primary" />
          <h2 className="text-lg font-semibold">Filters</h2>
          {(statusFilter !== 'all' || selectedTags.length > 0) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="ml-auto"
            >
              <X size={16} className="mr-1" />
              Clear
            </Button>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="text-sm font-medium mb-2 block">Status</label>
            <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as ProductStatus | 'all')}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="available">Available</SelectItem>
                <SelectItem value="coming-soon">Coming Soon</SelectItem>
                <SelectItem value="sold-out">Sold Out</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="md:col-span-2">
            <label className="text-sm font-medium mb-2 block">Tags</label>
            <div className="flex flex-wrap gap-2">
              {allTags.map(tag => (
                <Badge
                  key={tag}
                  variant={selectedTags.includes(tag) ? 'default' : 'outline'}
                  className="cursor-pointer hover:bg-primary/80 transition-colors"
                  onClick={() => toggleTag(tag)}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-muted-foreground text-lg mb-4">No products found matching your filters</p>
          <Button onClick={clearFilters}>Clear Filters</Button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={onViewDetails}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  )
}
