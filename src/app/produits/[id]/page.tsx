'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { Product } from '@/types'
import { Minus, Plus, Heart, Share2 } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import toast from 'react-hot-toast'

// Mock product data
const mockProduct: Product = {
  id: '1',
  name: 'Chemise en Soie Premium',
  description: 'Chemise élégante en soie italienne de la plus haute qualité. Confectionnée avec soin dans nos ateliers, cette pièce allie confort et raffinement. La soie naturelle offre une sensation luxueuse sur la peau tout en régulant parfaitement la température corporelle.',
  price: 450,
  sale_price: 380,
  category: 'Homme',
  subcategory: 'Chemises',
  brand: 'Vision',
  images: ['/products/shirt-1.jpg', '/products/shirt-2.jpg', '/products/shirt-3.jpg'],
  sizes: ['S', 'M', 'L', 'XL'],
  colors: ['Blanc', 'Noir', 'Bleu marine'],
  stock: 25,
  is_featured: true,
  is_active: true,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
}

export default function ProductPage() {
  const params = useParams()
  const [product, setProduct] = useState<Product | null>(null)
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [liked, setLiked] = useState(false)

  const addItem = useCartStore((state) => state.addItem)

  useEffect(() => {
    // In real app, fetch product by ID
    setProduct(mockProduct)
    setSelectedSize(mockProduct.sizes[0])
    setSelectedColor(mockProduct.colors[0])
  }, [params.id])

  if (!product) {
    return <div className="min-h-screen flex items-center justify-center">Chargement...</div>
  }

  const currentPrice = product.sale_price || product.price
  const hasDiscount = !!product.sale_price

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      toast.error('Veuillez sélectionner une taille et une couleur')
      return
    }

    addItem(product, selectedSize, selectedColor, quantity)
    toast.success('Produit ajouté au panier')
  }

  return (
    <div className="min-h-screen py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-[4/5] bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg overflow-hidden">
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-gray-400 text-lg font-medium">Image produit principale</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="aspect-square bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg cursor-pointer hover:opacity-75 transition-opacity"
                >
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-gray-400 text-sm">{i}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <p className="text-sm text-gray-500 mb-2">{product.category} / {product.subcategory}</p>
              <h1 className="font-playfair text-4xl font-bold text-primary-900 mb-4">
                {product.name}
              </h1>

              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl font-bold text-primary-900">
                  {currentPrice.toFixed(2)} €
                </span>
                {hasDiscount && (
                  <>
                    <span className="text-xl text-gray-400 line-through">
                      {product.price.toFixed(2)} €
                    </span>
                    <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-medium">
                      -{Math.round(((product.price - currentPrice) / product.price) * 100)}%
                    </span>
                  </>
                )}
              </div>

              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Size Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Taille: {selectedSize}
              </label>
              <div className="flex gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-6 py-3 border-2 rounded-md font-medium transition-colors ${
                      selectedSize === size
                        ? 'border-primary-900 bg-primary-900 text-white'
                        : 'border-gray-300 hover:border-primary-900'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Couleur: {selectedColor}
              </label>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-6 py-3 border-2 rounded-md font-medium transition-colors ${
                      selectedColor === color
                        ? 'border-primary-900 bg-primary-50'
                        : 'border-gray-300 hover:border-primary-900'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Quantité</label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="text-lg font-medium w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <button onClick={handleAddToCart} className="btn-primary w-full text-lg">
                Ajouter au panier - {(currentPrice * quantity).toFixed(2)} €
              </button>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setLiked(!liked)
                    toast.success(liked ? 'Retiré des favoris' : 'Ajouté aux favoris')
                  }}
                  className="flex-1 btn-secondary flex items-center justify-center gap-2"
                >
                  <Heart className={liked ? 'fill-current' : ''} />
                  Favoris
                </button>
                <button
                  onClick={() => toast.success('Lien copié')}
                  className="flex-1 btn-secondary flex items-center justify-center gap-2"
                >
                  <Share2 />
                  Partager
                </button>
              </div>
            </div>

            {/* Additional Info */}
            <div className="border-t pt-6 space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Livraison gratuite</span>
                <span className="font-medium">à partir de 100€</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Retours</span>
                <span className="font-medium">30 jours</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Stock</span>
                <span className="font-medium text-green-600">{product.stock} disponibles</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
