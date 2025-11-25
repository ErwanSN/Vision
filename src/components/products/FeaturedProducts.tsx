'use client'

import { useEffect, useState } from 'react'
import { Product } from '@/types'
import ProductCard from './ProductCard'

export default function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    // Mock products for demonstration
    const mockProducts: Product[] = [
      {
        id: '1',
        name: 'Chemise en Soie Premium',
        description: 'Chemise élégante en soie italienne',
        price: 450,
        sale_price: 380,
        category: 'Homme',
        subcategory: 'Chemises',
        brand: 'Vision',
        images: ['/products/shirt-1.jpg'],
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Blanc', 'Noir', 'Bleu marine'],
        stock: 25,
        is_featured: true,
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: '2',
        name: 'Costume Sur-mesure',
        description: 'Costume trois pièces en laine mérinos',
        price: 1850,
        category: 'Homme',
        subcategory: 'Costumes',
        brand: 'Vision',
        images: ['/products/suit-1.jpg'],
        sizes: ['48', '50', '52', '54'],
        colors: ['Noir', 'Gris anthracite', 'Bleu nuit'],
        stock: 12,
        is_featured: true,
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: '3',
        name: 'Robe de Soirée',
        description: 'Robe longue en satin avec broderies',
        price: 2200,
        sale_price: 1890,
        category: 'Femme',
        subcategory: 'Robes',
        brand: 'Vision',
        images: ['/products/dress-1.jpg'],
        sizes: ['36', '38', '40', '42'],
        colors: ['Rouge', 'Noir', 'Or'],
        stock: 8,
        is_featured: true,
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: '4',
        name: 'Sac à Main Cuir',
        description: 'Sac artisanal en cuir véritable',
        price: 980,
        category: 'Accessoires',
        subcategory: 'Sacs',
        brand: 'Vision',
        images: ['/products/bag-1.jpg'],
        sizes: ['Unique'],
        colors: ['Marron', 'Noir', 'Cognac'],
        stock: 15,
        is_featured: true,
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    ]

    setProducts(mockProducts)
  }, [])

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl font-bold text-primary-900 mb-4">
            Produits en Vedette
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez notre sélection de pièces d'exception, choisies avec soin pour leur qualité et leur raffinement
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
