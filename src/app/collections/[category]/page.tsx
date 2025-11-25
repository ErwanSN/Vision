'use client'

import { useParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Product } from '@/types'
import ProductCard from '@/components/products/ProductCard'
import { SlidersHorizontal } from 'lucide-react'

export default function CollectionPage() {
  const params = useParams()
  const category = params.category as string

  const [products, setProducts] = useState<Product[]>([])
  const [sortBy, setSortBy] = useState('featured')
  const [showFilters, setShowFilters] = useState(false)

  const categoryNames: Record<string, string> = {
    homme: 'Homme',
    femme: 'Femme',
    accessoires: 'Accessoires',
    nouveautes: 'Nouveautés',
  }

  useEffect(() => {
    // Mock products - in real app, fetch from Supabase filtered by category
    const mockProducts: Product[] = Array.from({ length: 12 }, (_, i) => ({
      id: `${i + 1}`,
      name: `Produit ${i + 1}`,
      description: 'Description du produit',
      price: 100 + i * 50,
      sale_price: i % 3 === 0 ? 80 + i * 40 : undefined,
      category: categoryNames[category] || 'Tous',
      subcategory: 'Sous-catégorie',
      brand: 'Vision',
      images: [`/products/product-${i + 1}.jpg`],
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Noir', 'Blanc', 'Gris'],
      stock: 10 + i,
      is_featured: i % 4 === 0,
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }))

    setProducts(mockProducts)
  }, [category])

  const sortedProducts = [...products].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return a.price - b.price
      case 'price-desc':
        return b.price - a.price
      case 'newest':
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      default:
        return b.is_featured ? 1 : -1
    }
  })

  return (
    <div className="min-h-screen py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-playfair text-4xl font-bold text-primary-900 mb-4">
            Collection {categoryNames[category] || category}
          </h1>
          <p className="text-gray-600">
            Découvrez notre sélection exclusive de vêtements de luxe
          </p>
        </div>

        {/* Filters and Sort */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
          >
            <SlidersHorizontal className="h-5 w-5" />
            <span>Filtres</span>
          </button>

          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              {sortedProducts.length} produits
            </span>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="featured">En vedette</option>
              <option value="newest">Nouveautés</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
            </select>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="card mb-8">
            <h3 className="font-semibold mb-4">Filtrer par</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Price Range */}
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Prix</h4>
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    <span className="text-sm">Moins de 100€</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    <span className="text-sm">100€ - 500€</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    <span className="text-sm">500€ - 1000€</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    <span className="text-sm">Plus de 1000€</span>
                  </label>
                </div>
              </div>

              {/* Sizes */}
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Tailles</h4>
                <div className="space-y-2">
                  {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                    <label key={size} className="flex items-center gap-2">
                      <input type="checkbox" />
                      <span className="text-sm">{size}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Couleurs</h4>
                <div className="space-y-2">
                  {['Noir', 'Blanc', 'Gris', 'Bleu', 'Rouge'].map((color) => (
                    <label key={color} className="flex items-center gap-2">
                      <input type="checkbox" />
                      <span className="text-sm">{color}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Load More */}
        <div className="mt-12 text-center">
          <button className="btn-secondary">
            Charger plus de produits
          </button>
        </div>
      </div>
    </div>
  )
}
