import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative h-[85vh] lg:h-[90vh] flex items-center justify-center bg-cream-100 overflow-hidden">
      {/* Background image overlay - subtle elegance */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950/5 via-navy-900/10 to-navy-800/5" />
        {/* Subtle texture pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,.03) 10px, rgba(0,0,0,.03) 20px)`
        }} />
      </div>

      <div className="relative z-10 text-center px-6 sm:px-8 lg:px-12 max-w-5xl mx-auto">
        {/* Seasonal tag */}
        <div className="mb-8">
          <span className="text-accent text-navy-800 font-medium">
            Printemps / Été 2025
          </span>
        </div>

        {/* Main heading */}
        <h1 className="heading-primary text-navy-950 mb-8">
          L&apos;Art de l&apos;Élégance Intemporelle
        </h1>

        {/* Subheading */}
        <p className="font-sans text-base sm:text-lg text-navy-700 mb-4 max-w-2xl mx-auto leading-relaxed">
          Découvrez une collection qui célèbre le raffinement classique
        </p>
        <p className="font-sans text-sm sm:text-base text-navy-600 mb-12 max-w-xl mx-auto leading-relaxed">
          Chaque pièce incarne notre engagement envers la qualité exceptionnelle et le style intemporel
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/collections/nouveautes"
            className="btn-primary"
          >
            Explorer la collection
          </Link>
          <Link
            href="/collections/homme"
            className="btn-secondary"
          >
            Collection Homme
          </Link>
        </div>

        {/* Decorative line */}
        <div className="mt-16 flex items-center justify-center gap-4">
          <div className="h-px w-12 bg-navy-300"></div>
          <div className="h-1 w-1 rounded-full bg-navy-400"></div>
          <div className="h-px w-12 bg-navy-300"></div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-cream-50 to-transparent" />
    </section>
  )
}
