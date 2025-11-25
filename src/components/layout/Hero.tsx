import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative h-[600px] lg:h-[700px] flex items-center justify-center bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700">
      <div className="absolute inset-0 bg-black/20" />

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="font-playfair text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6">
          VISION
        </h1>
        <p className="text-xl sm:text-2xl text-white/90 mb-4">
          Collection Luxe 2025
        </p>
        <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
          Découvrez l'excellence du luxe avec notre collection exclusive.
          Des pièces uniques qui redéfinissent l'élégance contemporaine.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/collections/nouveautes"
            className="btn-gold text-lg px-8 py-4"
          >
            Découvrir la collection
          </Link>
          <Link
            href="/collections/homme"
            className="btn-secondary bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white/20 text-lg px-8 py-4"
          >
            Collection Homme
          </Link>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}
