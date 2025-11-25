'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Product } from '@/types'
import { Heart, ShoppingCart } from 'lucide-react'
import { useState } from 'react'
import { useCartStore } from '@/store/cartStore'
import toast from 'react-hot-toast'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const [liked, setLiked] = useState(false)
  const addItem = useCartStore((state) => state.addItem)

  const currentPrice = product.sale_price || product.price
  const hasDiscount = !!product.sale_price

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem(product, product.sizes[0], product.colors[0])
    toast.success('Produit ajouté au panier')
  }

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault()
    setLiked(!liked)
    toast.success(liked ? 'Retiré des favoris' : 'Ajouté aux favoris')
  }

  return (
    <Link href={`/produits/${product.id}`} className="group">
      <div className="relative aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden mb-4">
        {/* Placeholder image */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
          <span className="text-gray-400 text-sm font-medium">Image produit</span>
        </div>

        {/* Discount badge */}
        {hasDiscount && (
          <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium z-10">
            -{Math.round(((product.price - currentPrice) / product.price) * 100)}%
          </div>
        )}

        {/* Actions */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
          <button
            onClick={handleLike}
            className="p-2 bg-white rounded-full shadow-md hover:scale-110 transition-transform"
          >
            <Heart
              className={`h-5 w-5 ${
                liked ? 'fill-red-500 text-red-500' : 'text-gray-700'
              }`}
            />
          </button>
          <button
            onClick={handleAddToCart}
            className="p-2 bg-white rounded-full shadow-md hover:scale-110 transition-transform"
          >
            <ShoppingCart className="h-5 w-5 text-gray-700" />
          </button>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      <div className="space-y-2">
        <h3 className="font-medium text-gray-900 line-clamp-1">{product.name}</h3>
        <p className="text-sm text-gray-500 line-clamp-2">{product.description}</p>

        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold text-primary-900">
            {currentPrice.toFixed(2)} €
          </span>
          {hasDiscount && (
            <span className="text-sm text-gray-400 line-through">
              {product.price.toFixed(2)} €
            </span>
          )}
        </div>

        {product.colors.length > 0 && (
          <div className="flex gap-1">
            {product.colors.slice(0, 4).map((color, index) => (
              <div
                key={index}
                className="w-6 h-6 rounded-full border-2 border-gray-200"
                style={{
                  backgroundColor:
                    color === 'Noir'
                      ? '#000'
                      : color === 'Blanc'
                      ? '#fff'
                      : color === 'Bleu marine' || color === 'Bleu nuit'
                      ? '#001f3f'
                      : color === 'Rouge'
                      ? '#e74c3c'
                      : color === 'Or'
                      ? '#d4af37'
                      : color === 'Marron'
                      ? '#8b4513'
                      : color === 'Cognac'
                      ? '#9a6324'
                      : color === 'Gris anthracite'
                      ? '#36454f'
                      : '#ccc',
                }}
                title={color}
              />
            ))}
          </div>
        )}
      </div>
    </Link>
  )
}
