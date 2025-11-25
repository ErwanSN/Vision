'use client'

import { useState } from 'react'
import { Package, ShoppingCart, Users, TrendingUp, Plus } from 'lucide-react'

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const stats = [
    {
      name: 'Ventes totales',
      value: '48 250 €',
      change: '+12.5%',
      icon: TrendingUp,
      color: 'bg-green-100 text-green-600',
    },
    {
      name: 'Commandes',
      value: '156',
      change: '+8.2%',
      icon: ShoppingCart,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      name: 'Produits',
      value: '89',
      change: '+4',
      icon: Package,
      color: 'bg-purple-100 text-purple-600',
    },
    {
      name: 'Clients',
      value: '1,234',
      change: '+15.3%',
      icon: Users,
      color: 'bg-orange-100 text-orange-600',
    },
  ]

  const recentOrders = [
    { id: 'VIS-20250125-1234', customer: 'Jean Dupont', total: 1250, status: 'processing' },
    { id: 'VIS-20250125-5678', customer: 'Marie Martin', total: 850, status: 'shipped' },
    { id: 'VIS-20250124-9012', customer: 'Pierre Durand', total: 2100, status: 'delivered' },
  ]

  const products = [
    { id: '1', name: 'Chemise en Soie Premium', price: 450, stock: 25, status: 'active' },
    { id: '2', name: 'Costume Sur-mesure', price: 1850, stock: 12, status: 'active' },
    { id: '3', name: 'Robe de Soirée', price: 2200, stock: 8, status: 'active' },
  ]

  const statusLabels: Record<string, string> = {
    pending: 'En attente',
    processing: 'En préparation',
    shipped: 'Expédiée',
    delivered: 'Livrée',
    active: 'Actif',
  }

  const statusColors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    processing: 'bg-purple-100 text-purple-800',
    shipped: 'bg-blue-100 text-blue-800',
    delivered: 'bg-green-100 text-green-800',
    active: 'bg-green-100 text-green-800',
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="font-playfair text-4xl font-bold text-primary-900">
            Administration Vision
          </h1>
          <p className="text-gray-600 mt-2">Gérez votre boutique en ligne</p>
        </div>

        {/* Tabs */}
        <div className="mb-8 border-b border-gray-200">
          <div className="flex gap-8">
            {['dashboard', 'products', 'orders', 'customers'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 px-1 border-b-2 font-medium transition-colors capitalize ${
                  activeTab === tab
                    ? 'border-primary-900 text-primary-900'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab === 'dashboard' ? 'Tableau de bord' :
                 tab === 'products' ? 'Produits' :
                 tab === 'orders' ? 'Commandes' : 'Clients'}
              </button>
            ))}
          </div>
        </div>

        {/* Dashboard */}
        {activeTab === 'dashboard' && (
          <>
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat) => {
                const Icon = stat.icon
                return (
                  <div key={stat.name} className="card">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">{stat.name}</p>
                        <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                        <p className="text-sm text-green-600 mt-1">{stat.change}</p>
                      </div>
                      <div className={`p-3 rounded-full ${stat.color}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Recent Orders */}
            <div className="card">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">Commandes récentes</h2>
                <button className="text-primary-900 hover:underline text-sm">
                  Voir tout
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                        N° Commande
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                        Client
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                        Total
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                        Statut
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <tr key={order.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4 font-mono text-sm">{order.id}</td>
                        <td className="py-3 px-4">{order.customer}</td>
                        <td className="py-3 px-4 font-semibold">{order.total.toFixed(2)} €</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded-full text-xs ${statusColors[order.status]}`}>
                            {statusLabels[order.status]}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <button className="text-primary-900 hover:underline text-sm">
                            Voir
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* Products */}
        {activeTab === 'products' && (
          <div className="card">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Gestion des produits</h2>
              <button className="btn-primary flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Ajouter un produit
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                      Produit
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                      Prix
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                      Stock
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                      Statut
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium">{product.name}</td>
                      <td className="py-3 px-4 font-semibold">{product.price.toFixed(2)} €</td>
                      <td className="py-3 px-4">
                        <span className={product.stock < 10 ? 'text-red-600' : ''}>
                          {product.stock}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs ${statusColors[product.status]}`}>
                          {statusLabels[product.status]}
                        </span>
                      </td>
                      <td className="py-3 px-4 space-x-2">
                        <button className="text-primary-900 hover:underline text-sm">
                          Modifier
                        </button>
                        <button className="text-red-600 hover:underline text-sm">
                          Supprimer
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Orders */}
        {activeTab === 'orders' && (
          <div className="card">
            <h2 className="text-xl font-semibold mb-6">Toutes les commandes</h2>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                      N° Commande
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                      Client
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                      Date
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                      Total
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                      Statut
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-mono text-sm">{order.id}</td>
                      <td className="py-3 px-4">{order.customer}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {new Date().toLocaleDateString('fr-FR')}
                      </td>
                      <td className="py-3 px-4 font-semibold">{order.total.toFixed(2)} €</td>
                      <td className="py-3 px-4">
                        <select className="px-2 py-1 rounded text-xs border border-gray-300">
                          <option value="pending">En attente</option>
                          <option value="processing" selected={order.status === 'processing'}>
                            En préparation
                          </option>
                          <option value="shipped" selected={order.status === 'shipped'}>
                            Expédiée
                          </option>
                          <option value="delivered" selected={order.status === 'delivered'}>
                            Livrée
                          </option>
                        </select>
                      </td>
                      <td className="py-3 px-4">
                        <button className="text-primary-900 hover:underline text-sm">
                          Détails
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Customers */}
        {activeTab === 'customers' && (
          <div className="card">
            <h2 className="text-xl font-semibold mb-6">Liste des clients</h2>
            <p className="text-gray-600">Gestion des clients à venir...</p>
          </div>
        )}
      </div>
    </div>
  )
}
