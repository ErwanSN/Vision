'use client'

import { useState } from 'react'
import { User, Package, MapPin, Heart, Settings, LogOut } from 'lucide-react'
import Link from 'next/link'

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState('profile')

  const tabs = [
    { id: 'profile', name: 'Profil', icon: User },
    { id: 'orders', name: 'Commandes', icon: Package },
    { id: 'addresses', name: 'Adresses', icon: MapPin },
    { id: 'favorites', name: 'Favoris', icon: Heart },
    { id: 'settings', name: 'Paramètres', icon: Settings },
  ]

  const mockOrders = [
    {
      id: 'VIS-20250125-1234',
      date: '2025-01-15',
      status: 'delivered',
      total: 1250.00,
      items: 3,
    },
    {
      id: 'VIS-20250110-5678',
      date: '2025-01-10',
      status: 'shipped',
      total: 850.00,
      items: 2,
    },
  ]

  const statusLabels: Record<string, string> = {
    pending: 'En attente',
    paid: 'Payée',
    processing: 'En préparation',
    shipped: 'Expédiée',
    delivered: 'Livrée',
    cancelled: 'Annulée',
  }

  const statusColors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    paid: 'bg-blue-100 text-blue-800',
    processing: 'bg-purple-100 text-purple-800',
    shipped: 'bg-indigo-100 text-indigo-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
  }

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-playfair text-4xl font-bold text-primary-900 mb-8">
          Mon Compte
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="card space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-md transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary-900 text-white'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{tab.name}</span>
                  </button>
                )
              })}

              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-md hover:bg-red-50 text-red-600 mt-4">
                <LogOut className="h-5 w-5" />
                <span>Déconnexion</span>
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            {activeTab === 'profile' && (
              <div className="card">
                <h2 className="text-2xl font-semibold mb-6">Informations personnelles</h2>
                <form className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Nom complet
                      </label>
                      <input
                        type="text"
                        defaultValue="Jean Dupont"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        defaultValue="jean.dupont@email.com"
                        className="input-field"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      defaultValue="+33 6 12 34 56 78"
                      className="input-field"
                    />
                  </div>

                  <button type="submit" className="btn-primary">
                    Enregistrer les modifications
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold">Mes commandes</h2>

                {mockOrders.map((order) => (
                  <div key={order.id} className="card">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-semibold text-lg">Commande {order.id}</h3>
                        <p className="text-sm text-gray-600">
                          {new Date(order.date).toLocaleDateString('fr-FR', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                          })}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[order.status]}`}>
                        {statusLabels[order.status]}
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-sm text-gray-600">
                          {order.items} article{order.items > 1 ? 's' : ''}
                        </p>
                        <p className="text-lg font-semibold text-primary-900">
                          {order.total.toFixed(2)} €
                        </p>
                      </div>
                      <Link
                        href={`/commandes/${order.id}`}
                        className="btn-secondary"
                      >
                        Voir les détails
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'addresses' && (
              <div className="card">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-semibold">Mes adresses</h2>
                  <button className="btn-primary">Ajouter une adresse</button>
                </div>

                <div className="space-y-4">
                  <div className="border-2 border-primary-900 bg-primary-50 rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold">Adresse principale</h3>
                          <span className="bg-primary-900 text-white text-xs px-2 py-1 rounded">
                            Par défaut
                          </span>
                        </div>
                        <p className="text-gray-700">Jean Dupont</p>
                        <p className="text-gray-700">123 Avenue des Champs-Élysées</p>
                        <p className="text-gray-700">75008 Paris, France</p>
                        <p className="text-gray-700">+33 6 12 34 56 78</p>
                      </div>
                      <button className="text-primary-900 hover:underline text-sm">
                        Modifier
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'favorites' && (
              <div className="card">
                <h2 className="text-2xl font-semibold mb-6">Mes favoris</h2>
                <p className="text-gray-600">Aucun favori pour le moment</p>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="card">
                <h2 className="text-2xl font-semibold mb-6">Paramètres</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium mb-2">Notifications</h3>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked />
                      <span className="text-sm">Recevoir les emails promotionnels</span>
                    </label>
                    <label className="flex items-center gap-2 mt-2">
                      <input type="checkbox" defaultChecked />
                      <span className="text-sm">Recevoir les notifications de commande</span>
                    </label>
                  </div>

                  <div>
                    <h3 className="font-medium mb-2">Changer le mot de passe</h3>
                    <button className="btn-secondary">Modifier le mot de passe</button>
                  </div>

                  <div className="pt-6 border-t">
                    <button className="text-red-600 hover:underline text-sm">
                      Supprimer mon compte
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
