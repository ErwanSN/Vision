'use client'

import { useCartStore } from '@/store/cartStore'
import Link from 'next/link'
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'

export default function CartPage() {
  const { items, updateQuantity, removeItem, getTotalPrice } = useCartStore()
  const [promoCode, setPromoCode] = useState('')

  const subtotal = getTotalPrice()
  const shipping = subtotal > 100 ? 0 : 15
  const total = subtotal + shipping

  const handleApplyPromo = () => {
    if (promoCode.trim()) {
      toast.success('Code promo appliqué !')
    }
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="h-24 w-24 text-gray-300 mx-auto mb-4" />
          <h2 className="font-playfair text-3xl font-bold text-gray-900 mb-4">
            Votre panier est vide
          </h2>
          <p className="text-gray-600 mb-8">
            Découvrez notre collection et ajoutez des articles à votre panier
          </p>
          <Link href="/" className="btn-primary">
            Continuer vos achats
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-playfair text-4xl font-bold text-primary-900 mb-8">
          Panier ({items.length})
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => {
              const price = item.product.sale_price || item.product.price

              return (
                <div key={item.id} className="card flex gap-6">
                  {/* Product Image */}
                  <div className="w-32 h-40 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-gray-400 text-xs">Image</span>
                  </div>

                  {/* Product Info */}
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <div>
                        <h3 className="font-semibold text-lg mb-1">
                          {item.product.name}
                        </h3>
                        <p className="text-sm text-gray-600 mb-2">
                          {item.size} / {item.color}
                        </p>
                        <p className="text-lg font-semibold text-primary-900">
                          {price.toFixed(2)} €
                        </p>
                      </div>

                      <button
                        onClick={() => {
                          removeItem(item.id)
                          toast.success('Article retiré du panier')
                        }}
                        className="p-2 hover:bg-gray-100 rounded-full h-fit"
                      >
                        <Trash2 className="h-5 w-5 text-gray-500" />
                      </button>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3 mt-4">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 border border-gray-300 rounded-md hover:bg-gray-50"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="text-base font-medium w-8 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 border border-gray-300 rounded-md hover:bg-gray-50"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card sticky top-24">
              <h2 className="font-semibold text-xl mb-6">Récapitulatif</h2>

              {/* Promo Code */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Code promo
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Entrez votre code"
                    className="input-field flex-1"
                  />
                  <button onClick={handleApplyPromo} className="btn-secondary px-4">
                    Appliquer
                  </button>
                </div>
              </div>

              {/* Price Details */}
              <div className="space-y-3 mb-6 pb-6 border-b">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Sous-total</span>
                  <span className="font-medium">{subtotal.toFixed(2)} €</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Livraison</span>
                  <span className="font-medium">
                    {shipping === 0 ? 'Gratuite' : `${shipping.toFixed(2)} €`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-gray-500">
                    Livraison gratuite à partir de 100€
                  </p>
                )}
              </div>

              {/* Total */}
              <div className="flex justify-between text-lg font-bold mb-6">
                <span>Total</span>
                <span className="text-primary-900">{total.toFixed(2)} €</span>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <Link href="/commandes/checkout" className="btn-primary w-full block text-center">
                  Commander
                </Link>
                <Link href="/" className="btn-secondary w-full block text-center">
                  Continuer mes achats
                </Link>
              </div>

              {/* Trust Signals */}
              <div className="mt-6 pt-6 border-t space-y-2 text-xs text-gray-600">
                <p>✓ Paiement sécurisé</p>
                <p>✓ Livraison rapide 2-5 jours</p>
                <p>✓ Retours gratuits sous 30 jours</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
