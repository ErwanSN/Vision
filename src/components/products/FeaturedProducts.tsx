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
    <section className="py-24 bg-cream-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-accent text-navy-800 font-medium mb-4 block">
            Nouvelle Collection
          </span>
          <h2 className="heading-secondary mb-6">
            Pièces d&apos;Exception
          </h2>
          <p className="font-sans text-navy-600 max-w-2xl mx-auto leading-relaxed">
            Une sélection raffinée qui incarne notre engagement envers la qualité exceptionnelle et le style intemporel
          </p>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
