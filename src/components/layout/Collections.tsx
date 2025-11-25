import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function Collections() {
  const collections = [
    {
      title: 'Homme',
      description: 'Élégance masculine raffinée',
      href: '/collections/homme',
      image: 'bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700',
    },
    {
      title: 'Femme',
      description: 'Sophistication intemporelle',
      href: '/collections/femme',
      image: 'bg-gradient-to-br from-cream-500 via-cream-400 to-cream-300',
    },
    {
      title: 'Accessoires',
      description: 'Les détails qui font la différence',
      href: '/collections/accessoires',
      image: 'bg-gradient-to-br from-gold-600 via-gold-500 to-gold-400',
    },
  ]

  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-accent text-navy-800 font-medium mb-4 block">
            Collections
          </span>
          <h2 className="heading-secondary mb-6">
            Explorez Nos Univers
          </h2>
          <p className="font-sans text-navy-600 max-w-2xl mx-auto leading-relaxed">
            Chaque collection incarne notre vision du luxe contemporain et de l&apos;élégance intemporelle
          </p>
        </div>

        {/* Collections grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <Link
              key={collection.title}
              href={collection.href}
              className="group relative h-[500px] overflow-hidden bg-cream-100"
            >
              <div className={`absolute inset-0 ${collection.image}`}>
                <div className={`absolute inset-0 transition-all duration-500 ${
                  index === 1
                    ? 'bg-navy-950/30 group-hover:bg-navy-950/40'
                    : 'bg-black/30 group-hover:bg-black/40'
                }`} />
              </div>

              <div className="relative h-full flex flex-col justify-end p-10">
                <h3 className={`font-serif text-4xl font-light tracking-wide mb-3 transition-transform duration-300 group-hover:-translate-y-1 ${
                  index === 1 ? 'text-navy-950' : 'text-white'
                }`}>
                  {collection.title}
                </h3>
                <p className={`font-sans text-sm mb-6 ${
                  index === 1 ? 'text-navy-800' : 'text-white/90'
                }`}>
                  {collection.description}
                </p>
                <div className={`flex items-center font-sans text-xs tracking-widest uppercase font-medium transition-transform duration-300 group-hover:translate-x-1 ${
                  index === 1 ? 'text-navy-950' : 'text-white'
                }`}>
                  <span>Découvrir</span>
                  <ArrowRight className="ml-3 h-4 w-4 stroke-[1.5]" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
