export interface User {
  id: string
  email: string
  full_name: string
  phone?: string
  created_at: string
  updated_at: string
}

export interface Address {
  id: string
  user_id: string
  full_name: string
  address_line1: string
  address_line2?: string
  city: string
  postal_code: string
  country: string
  phone: string
  is_default: boolean
  created_at: string
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  sale_price?: number
  category: string
  subcategory?: string
  brand?: string
  images: string[]
  sizes: string[]
  colors: string[]
  stock: number
  is_featured: boolean
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface CartItem {
  id: string
  user_id: string
  product_id: string
  quantity: number
  size: string
  color: string
  created_at: string
  product?: Product
}

export interface Order {
  id: string
  user_id: string
  order_number: string
  status: OrderStatus
  total_amount: number
  shipping_address: Address
  items: OrderItem[]
  promo_code?: string
  discount_amount: number
  stripe_payment_intent_id?: string
  tracking_number?: string
  created_at: string
  updated_at: string
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  quantity: number
  price: number
  size: string
  color: string
  product?: Product
}

export type OrderStatus =
  | 'pending'
  | 'paid'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded'

export interface PromoCode {
  id: string
  code: string
  discount_type: 'percentage' | 'fixed'
  discount_value: number
  min_purchase_amount?: number
  max_uses?: number
  current_uses: number
  is_active: boolean
  valid_from: string
  valid_until: string
  created_at: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  image_url?: string
  parent_id?: string
  order: number
  is_active: boolean
}
