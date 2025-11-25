import Link from 'next/link'
import { Instagram, Facebook, Twitter } from 'lucide-react'

export default function Footer() {
  const footerLinks = {
    shop: [
      { name: 'Homme', href: '/collections/homme' },
      { name: 'Femme', href: '/collections/femme' },
      { name: 'Accessoires', href: '/collections/accessoires' },
      { name: 'Nouveautés', href: '/nouveautes' },
    ],
    help: [
      { name: 'Service Client', href: '/contact' },
      { name: 'Livraison', href: '/livraison' },
      { name: 'Retours', href: '/retours' },
      { name: 'FAQ', href: '/faq' },
    ],
    company: [
      { name: 'À propos', href: '/a-propos' },
      { name: 'Carrières', href: '/carrieres' },
      { name: 'Confidentialité', href: '/confidentialite' },
      { name: 'CGV', href: '/cgv' },
    ],
  }

  return (
    <footer className="bg-primary-900 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-playfair text-2xl font-bold mb-4">VISION</h3>
            <p className="text-gray-300 text-sm">
              L'excellence du luxe à portée de main. Découvrez notre collection exclusive de vêtements haut de gamme.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="hover:text-gold-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-gold-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-gold-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold mb-4">Boutique</h4>
            <ul className="space-y-2">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-semibold mb-4">Aide</h4>
            <ul className="space-y-2">
              {footerLinks.help.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Entreprise</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-white text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-700 text-center text-gray-300 text-sm">
          <p>&copy; {new Date().getFullYear()} Vision. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
