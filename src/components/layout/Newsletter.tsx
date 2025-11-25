'use client'

import { useState } from 'react'
import toast from 'react-hot-toast'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simulate API call
    setTimeout(() => {
      toast.success('Merci de votre inscription !')
      setEmail('')
      setLoading(false)
    }, 1000)
  }

  return (
    <section className="py-24 bg-navy-950 text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          {/* Decorative line */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-12 bg-cream-500"></div>
            <div className="h-1 w-1 rounded-full bg-cream-400"></div>
            <div className="h-px w-12 bg-cream-500"></div>
          </div>

          <span className="font-sans text-xs font-medium tracking-widest uppercase text-cream-300 mb-6 block">
            Newsletter
          </span>

          <h2 className="font-serif text-3xl md:text-4xl font-light tracking-wide text-white mb-6">
            Restez Informé de Nos Nouveautés
          </h2>
          <p className="font-sans text-cream-200 mb-10 leading-relaxed">
            Recevez en exclusivité nos nouvelles collections, événements privés et offres exceptionnelles
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Votre adresse email"
              required
              className="flex-1 px-6 py-4 bg-white/10 backdrop-blur-sm border border-cream-500/30 text-white placeholder:text-cream-400 font-sans text-sm focus:outline-none focus:border-cream-300 focus:bg-white/15 transition-all"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-white hover:bg-cream-100 text-navy-950 px-8 py-4 font-sans text-xs tracking-widest uppercase font-medium transition-colors duration-200 disabled:opacity-50 whitespace-nowrap"
            >
              {loading ? 'Envoi...' : "S'inscrire"}
            </button>
          </form>

          <p className="font-sans text-xs text-cream-400 mt-6 tracking-wide">
            Vous pouvez vous désinscrire à tout moment. Consultez notre politique de confidentialité.
          </p>
        </div>
      </div>
    </section>
  )
}
