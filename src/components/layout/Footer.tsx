import React from 'react'
import Link from 'next/link'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    services: [
      { name: 'Visage', href: '/visage' },
      { name: 'Corps', href: '/corps' },
      { name: 'Soins Avancés', href: '/soins-avances' },
      { name: 'Blog', href: '/blog-page' },
    ],
    specialites: [
      { name: 'Laser Esthétique', href: '/laser-esthetique' },
      { name: 'Injections', href: '/injection-esthetique' },
      { name: 'Remodelage', href: '/remodelage' },
      { name: 'Peeling', href: '/peeling-l-isle-adam' },
      { name: 'Luminothérapie', href: '/luminotherapie-l-isle-adam' },
    ],
    legal: [
      { name: 'Politique de Confidentialité', href: '/politique-de-confidentialite' },
      { name: "Conditions d'Utilisation", href: '/conditions-generales-dutilisation' },
    ],
  }

  return (
    <footer className="bg-black text-white">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand & Contact */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-4" style={{fontFamily: 'ARP Display 240, sans-serif'}}>
              CLINIQUE LA MARINA
            </h3>
            <p className="text-gray-400 mb-6">
              Centre de médecine esthétique à L'Isle-Adam
            </p>
            
            <div className="space-y-3">
              <div className="flex items-start">
                <svg className="w-5 h-5 mt-1 mr-3 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <p className="text-gray-300">14, Avenue Paul Thoureau</p>
                  <p className="text-gray-300">95290 L'Isle-Adam</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-3 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:0134555044" className="text-gray-300 hover:text-accent transition-colors">
                  01 34 55 50 44
                </a>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-gray-400">
              Nos Services
            </h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-accent transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Spécialités */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-gray-400">
              Spécialités
            </h4>
            <ul className="space-y-2">
              {footerLinks.specialites.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-accent transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-gray-400">
              Newsletter
            </h4>
            <p className="text-sm text-gray-300 mb-4">
              Inscrivez-vous pour recevoir nos actualités
            </p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Votre email"
                className="w-full px-4 py-2 bg-gray-900 border border-gray-800 rounded text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-colors"
              />
              <button
                type="submit"
                className="w-full btn-accent text-sm"
              >
                S'inscrire
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              © {currentYear} Clinique La Marina. Tous droits réservés.
            </p>
            <div className="flex space-x-6">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm text-gray-400 hover:text-accent transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer