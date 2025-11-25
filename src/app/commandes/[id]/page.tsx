'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { CheckCircle, Package, Truck, Home } from 'lucide-react'

export default function OrderPage() {
  const params = useParams()
  const orderId = params.id as string

  // Mock order data
  const order = {
    id: orderId,
    date: new Date().toISOString(),
    status: 'processing',
    total: 1250.00,
    shipping: {
      fullName: 'Jean Dupont',
      address: '123 Avenue des Champs-Élysées',
      city: 'Paris',
      postalCode: '75008',
      country: 'France',
    },
    items: [
      {
        id: '1',
        name: 'Chemise en Soie Premium',
        price: 380,
        quantity: 1,
        size: 'M',
        color: 'Blanc',
      },
      {
        id: '2',
        name: 'Costume Sur-mesure',
        price: 1850,
        quantity: 1,
        size: '50',
        color: 'Noir',
      },
    ],
    trackingSteps: [
      { status: 'paid', label: 'Commande payée', date: new Date(), completed: true },
      { status: 'processing', label: 'En préparation', date: new Date(), completed: true },
      { status: 'shipped', label: 'Expédiée', date: null, completed: false },
      { status: 'delivered', label: 'Livrée', date: null, completed: false },
    ],
  }

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Success Message */}
        <div className="card mb-8 text-center">
          <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
          <h1 className="font-playfair text-3xl font-bold text-primary-900 mb-2">
            Commande confirmée !
          </h1>
          <p className="text-gray-600 mb-4">
            Merci pour votre commande. Un email de confirmation a été envoyé.
          </p>
          <p className="text-sm text-gray-500">
            Numéro de commande: <span className="font-mono font-semibold">{orderId}</span>
          </p>
        </div>

        {/* Order Tracking */}
        <div className="card mb-8">
          <h2 className="text-2xl font-semibold mb-6">Suivi de commande</h2>

          <div className="relative">
            {order.trackingSteps.map((step, index) => (
              <div key={step.status} className="relative pb-8 last:pb-0">
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                    step.completed ? 'bg-green-600 text-white' : 'bg-gray-300 text-gray-600'
                  }`}>
                    {step.status === 'paid' && <CheckCircle className="h-5 w-5" />}
                    {step.status === 'processing' && <Package className="h-5 w-5" />}
                    {step.status === 'shipped' && <Truck className="h-5 w-5" />}
                    {step.status === 'delivered' && <Home className="h-5 w-5" />}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-1">
                    <p className={`font-semibold ${step.completed ? 'text-gray-900' : 'text-gray-500'}`}>
                      {step.label}
                    </p>
                    {step.date && (
                      <p className="text-sm text-gray-600">
                        {new Date(step.date).toLocaleString('fr-FR', {
                          day: 'numeric',
                          month: 'long',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    )}
                  </div>
                </div>

                {/* Connector Line */}
                {index < order.trackingSteps.length - 1 && (
                  <div className={`absolute left-5 top-10 w-0.5 h-8 ${
                    step.completed ? 'bg-green-600' : 'bg-gray-300'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Order Details */}
        <div className="card mb-8">
          <h2 className="text-2xl font-semibold mb-6">Détails de la commande</h2>

          <div className="space-y-4 mb-6">
            {order.items.map((item) => (
              <div key={item.id} className="flex gap-4 pb-4 border-b last:border-0">
                <div className="w-20 h-24 bg-gradient-to-br from-gray-200 to-gray-300 rounded flex-shrink-0" />

                <div className="flex-1">
                  <h3 className="font-semibold mb-1">{item.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    Taille: {item.size} • Couleur: {item.color}
                  </p>
                  <p className="text-sm">
                    <span className="text-gray-600">Quantité: {item.quantity}</span>
                    <span className="mx-2">•</span>
                    <span className="font-semibold">{item.price.toFixed(2)} €</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between text-lg font-bold pt-4 border-t">
            <span>Total payé</span>
            <span className="text-primary-900">{order.total.toFixed(2)} €</span>
          </div>
        </div>

        {/* Shipping Address */}
        <div className="card mb-8">
          <h2 className="text-2xl font-semibold mb-4">Adresse de livraison</h2>
          <div className="text-gray-700">
            <p className="font-medium">{order.shipping.fullName}</p>
            <p>{order.shipping.address}</p>
            <p>{order.shipping.postalCode} {order.shipping.city}</p>
            <p>{order.shipping.country}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/" className="btn-primary flex-1 text-center">
            Continuer mes achats
          </Link>
          <Link href="/compte" className="btn-secondary flex-1 text-center">
            Voir toutes mes commandes
          </Link>
        </div>
      </div>
    </div>
  )
}
