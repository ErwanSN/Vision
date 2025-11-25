'use client'

import Link from 'next/link'
import { ShoppingBag, User, Search, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useCartStore } from '@/store/cartStore'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const totalItems = useCartStore((state) => state.getTotalItems())

  const navigation = [
    { name: 'Homme', href: '/collections/homme' },
    { name: 'Femme', href: '/collections/femme' },
    { name: 'Accessoires', href: '/collections/accessoires' },
    { name: 'Collections', href: '/nouveautes' },
  ]

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <nav className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-24 items-center justify-between">
          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden p-2 -ml-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5 text-navy-950" />
            ) : (
              <Menu className="h-5 w-5 text-navy-950" />
            )}
          </button>

          {/* Logo - Centered on mobile, left on desktop */}
          <div className="flex-1 lg:flex-none text-center lg:text-left">
            <Link href="/" className="inline-flex items-center">
              <span className="font-serif text-3xl lg:text-4xl font-light tracking-widest text-navy-950">
                VISION
              </span>
            </Link>
          </div>

          {/* Desktop Navigation - Centered */}
          <div className="hidden lg:flex lg:gap-x-12 absolute left-1/2 -translate-x-1/2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-xs font-sans font-medium tracking-widest uppercase text-navy-800 hover:text-navy-950 transition-colors duration-200 py-1 border-b-2 border-transparent hover:border-navy-950"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Right side icons */}
          <div className="flex items-center gap-6">
            <button className="p-1.5 hover:opacity-70 transition-opacity">
              <Search className="h-5 w-5 text-navy-950 stroke-[1.5]" />
            </button>

            <Link
              href="/compte"
              className="hidden sm:block p-1.5 hover:opacity-70 transition-opacity"
            >
              <User className="h-5 w-5 text-navy-950 stroke-[1.5]" />
            </Link>

            <Link
              href="/panier"
              className="p-1.5 hover:opacity-70 transition-opacity relative"
            >
              <ShoppingBag className="h-5 w-5 text-navy-950 stroke-[1.5]" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-navy-950 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-sans font-medium">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-6 border-t border-gray-100">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block py-4 text-sm font-sans font-medium tracking-widest uppercase text-navy-800 hover:text-navy-950 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/compte"
              className="block py-4 text-sm font-sans font-medium tracking-widest uppercase text-navy-800 hover:text-navy-950 transition-colors border-t border-gray-100 mt-4 pt-6"
              onClick={() => setMobileMenuOpen(false)}
            >
              Mon Compte
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}
