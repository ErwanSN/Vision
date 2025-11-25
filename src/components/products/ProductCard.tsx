'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Product } from '@/types'
import { Heart } from 'lucide-react'
import { useState } from 'react'
import { useCartStore } from '@/store/cartStore'
import toast from 'react-hot-toast'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const [liked, setLiked] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const addItem = useCartStore((state) => state.addItem)

  const currentPrice = product.sale_price || product.price
  const hasDiscount = !!product.sale_price

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addItem(product, product.sizes[0], product.colors[0])
    toast.success('Ajouté au panier')
  }

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault()
    setLiked(!liked)
  }

  return (
    <Link
      href={`/produits/${product.id}`}
      className="group block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[3/4] bg-cream-200 overflow-hidden mb-5">
        {/* Placeholder image with subtle gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-cream-200 via-cream-300 to-cream-400 flex items-center justify-center">
          <span className="font-serif text-navy-200 text-sm tracking-widest">VISION</span>
        </div>

        {/* Discount badge - minimal and elegant */}
        {hasDiscount && (
          <div className="absolute top-6 left-6 bg-navy-950 text-white px-4 py-1.5 text-xs font-sans font-medium tracking-widest uppercase z-10">
            Sale
          </div>
        )}

        {/* Wishlist button - minimal */}
        <button
          onClick={handleLike}
          className="absolute top-6 right-6 p-2 bg-white/90 backdrop-blur-sm hover:bg-white transition-all duration-200 z-10"
        >
          <Heart
            className={`h-4 w-4 stroke-[1.5] transition-colors ${
              liked ? 'fill-navy-950 text-navy-950' : 'text-navy-700'
            }`}
          />
        </button>

        {/* Quick add to cart - appears on hover */}
        <div
          className={`absolute inset-x-0 bottom-0 transform transition-all duration-300 ${
            isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
          }`}
        >
          <button
            onClick={handleAddToCart}
            className="w-full bg-navy-950 hover:bg-navy-900 text-white py-4 text-xs tracking-widest uppercase font-sans font-medium transition-colors duration-200"
          >
            Ajouter au panier
          </button>
        </div>

        {/* Subtle hover overlay */}
        <div className="absolute inset-0 bg-navy-950/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="space-y-3">
        {/* Product name */}
        <h3 className="font-sans text-sm font-medium text-navy-900 tracking-wide line-clamp-1 uppercase">
          {product.name}
        </h3>

        {/* Description - subtle */}
        <p className="font-sans text-xs text-navy-600 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        {/* Price */}
        <div className="flex items-baseline gap-2 pt-1">
          <span className="font-sans text-base font-medium text-navy-950">
            {currentPrice.toFixed(2)} €
          </span>
          {hasDiscount && (
            <span className="font-sans text-sm text-navy-400 line-through">
              {product.price.toFixed(2)} €
            </span>
          )}
        </div>

        {/* Color swatches - minimal */}
        {product.colors.length > 0 && (
          <div className="flex gap-2 pt-1">
            {product.colors.slice(0, 5).map((color, index) => (
              <div
                key={index}
                className="w-5 h-5 border border-gray-300 hover:border-navy-950 transition-colors cursor-pointer"
                style={{
                  backgroundColor:
                    color === 'Noir'
                      ? '#000'
                      : color === 'Blanc'
                      ? '#fff'
                      : color === 'Bleu marine' || color === 'Bleu nuit'
                      ? '#001529'
                      : color === 'Rouge'
                      ? '#8B0000'
                      : color === 'Or'
                      ? '#b8964f'
                      : color === 'Marron'
                      ? '#654321'
                      : color === 'Cognac'
                      ? '#9a6324'
                      : color === 'Gris anthracite'
                      ? '#36454f'
                      : '#d4cfc0',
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
