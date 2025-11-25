import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function Collections() {
  const collections = [
    {
      title: 'Homme',
      description: 'Élégance masculine raffinée',
      href: '/collections/homme',
      image: 'bg-gradient-to-br from-gray-800 to-gray-900',
    },
    {
      title: 'Femme',
      description: 'Sophistication intemporelle',
      href: '/collections/femme',
      image: 'bg-gradient-to-br from-rose-900 to-rose-800',
    },
    {
      title: 'Accessoires',
      description: 'Les détails qui font la différence',
      href: '/collections/accessoires',
      image: 'bg-gradient-to-br from-amber-900 to-amber-800',
    },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl font-bold text-primary-900 mb-4">
            Nos Collections
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explorez nos collections soigneusement sélectionnées pour incarner le luxe et le raffinement
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {collections.map((collection) => (
            <Link
              key={collection.title}
              href={collection.href}
              className="group relative h-96 rounded-lg overflow-hidden"
            >
              <div className={`absolute inset-0 ${collection.image}`}>
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
              </div>

              <div className="relative h-full flex flex-col justify-end p-8 text-white">
                <h3 className="font-playfair text-3xl font-bold mb-2">
                  {collection.title}
                </h3>
                <p className="text-white/90 mb-4">{collection.description}</p>
                <div className="flex items-center text-sm font-medium">
                  <span>Explorer</span>
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
