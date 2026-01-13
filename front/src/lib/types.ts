export type ProductStatus = 'available' | 'coming-soon' | 'sold-out'

export interface Product {
  id: string
  name: string
  description: string
  image: string
  status: ProductStatus
  tags: string[]
  price: number
  details?: string
}

export interface CartItem {
  productId: string
  quantity: number
}

export interface Order {
  id: string
  items: Array<{
    product: Product
    quantity: number
  }>
  total: number
  date: string
  cardLastFour: string
}
