import Link from 'next/link'
import { Instagram, Facebook, Twitter } from 'lucide-react'

export default function Footer() {
  const footerLinks = {
    shop: [
      { name: 'Homme', href: '/collections/homme' },
      { name: 'Femme', href: '/collections/femme' },
      { name: 'Accessoires', href: '/collections/accessoires' },
      { name: 'Collections', href: '/nouveautes' },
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
    <footer className="bg-navy-950 text-white border-t border-navy-900">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-3xl font-light tracking-widest mb-6">VISION</h3>
            <p className="text-cream-300 text-sm leading-relaxed mb-8">
              L&apos;excellence du luxe intemporel. Une collection exclusive qui célèbre le raffinement et la qualité exceptionnelle.
            </p>
            <div className="flex gap-5">
              <a href="#" className="hover:text-cream-200 transition-colors">
                <Instagram className="h-5 w-5 stroke-[1.5]" />
              </a>
              <a href="#" className="hover:text-cream-200 transition-colors">
                <Facebook className="h-5 w-5 stroke-[1.5]" />
              </a>
              <a href="#" className="hover:text-cream-200 transition-colors">
                <Twitter className="h-5 w-5 stroke-[1.5]" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-sans text-xs font-semibold tracking-widest uppercase mb-6 text-cream-100">Boutique</h4>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-cream-300 hover:text-white text-sm transition-colors font-sans"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-sans text-xs font-semibold tracking-widest uppercase mb-6 text-cream-100">Aide</h4>
            <ul className="space-y-3">
              {footerLinks.help.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-cream-300 hover:text-white text-sm transition-colors font-sans"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-sans text-xs font-semibold tracking-widest uppercase mb-6 text-cream-100">Entreprise</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-cream-300 hover:text-white text-sm transition-colors font-sans"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-navy-900 text-center">
          <p className="text-cream-400 text-xs font-sans tracking-wide">
            &copy; {new Date().getFullYear()} Vision. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  )
}
