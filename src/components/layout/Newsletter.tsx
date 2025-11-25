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
    <section className="py-20 bg-primary-900 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-playfair text-4xl font-bold mb-4">
            Restez informé
          </h2>
          <p className="text-white/80 mb-8">
            Inscrivez-vous à notre newsletter pour recevoir nos offres exclusives et découvrir nos nouvelles collections en avant-première
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Votre adresse email"
              required
              className="flex-1 px-6 py-3 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-gold-500"
            />
            <button
              type="submit"
              disabled={loading}
              className="btn-gold whitespace-nowrap disabled:opacity-50"
            >
              {loading ? 'Envoi...' : "S'inscrire"}
            </button>
          </form>

          <p className="text-sm text-white/60 mt-4">
            Vous pouvez vous désinscrire à tout moment. Consultez notre politique de confidentialité.
          </p>
        </div>
      </div>
    </section>
  )
}
