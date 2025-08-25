'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navigation = [
    { name: 'Accueil', href: '/' },
    { name: 'La Clinique', href: '/la-clinique' },
    {
      name: 'Spécialités',
      href: '#',
      submenu: [
        { name: 'Laser Esthétique', href: '/laser-esthetique' },
        { name: 'Injections Esthétique', href: '/injection-esthetique' },
        { name: 'Remodelage', href: '/remodelage' },
        { name: 'Peeling', href: '/peeling-l-isle-adam' },
        { name: 'Luminothérapie', href: '/luminotherapie-l-isle-adam' },
      ],
    },
    { name: 'Contact', href: '/contact-centre-de-medecine-esthetique' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="container">
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-bold text-black" style={{fontFamily: 'ARP Display 240, sans-serif'}}>
              CLINIQUE LA MARINA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <div key={item.name} className="relative group">
                {item.submenu ? (
                  <>
                    <button className="text-sm font-medium uppercase tracking-wider text-gray-900 hover:text-accent transition-colors">
                      {item.name}
                    </button>
                    <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-lg rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                      <div className="py-2">
                        {item.submenu.map((subitem) => (
                          <Link
                            key={subitem.name}
                            href={subitem.href}
                            className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-accent transition-colors"
                          >
                            {subitem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={`text-sm font-medium uppercase tracking-wider transition-colors ${
                      pathname === item.href
                        ? 'text-accent'
                        : 'text-gray-900 hover:text-accent'
                    }`}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
            <Link
              href="/contact-centre-de-medecine-esthetique"
              className="btn-primary"
            >
              Prendre RDV
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2"
            aria-label="Menu"
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span
                className={`w-full h-0.5 bg-black transition-all duration-300 ${
                  isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`w-full h-0.5 bg-black transition-all duration-300 ${
                  isMobileMenuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`w-full h-0.5 bg-black transition-all duration-300 ${
                  isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </div>
          </button>
        </nav>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden fixed inset-x-0 top-20 bg-white shadow-lg transition-all duration-300 ${
            isMobileMenuOpen
              ? 'opacity-100 visible translate-y-0'
              : 'opacity-0 invisible -translate-y-4'
          }`}
        >
          <div className="py-4">
            {navigation.map((item) => (
              <div key={item.name}>
                {item.submenu ? (
                  <div className="px-4 py-2">
                    <div className="text-sm font-medium uppercase tracking-wider text-gray-500 mb-2">
                      {item.name}
                    </div>
                    {item.submenu.map((subitem) => (
                      <Link
                        key={subitem.name}
                        href={subitem.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block py-2 pl-4 text-sm text-gray-700 hover:text-accent transition-colors"
                      >
                        {subitem.name}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block px-4 py-3 text-sm font-medium uppercase tracking-wider transition-colors ${
                      pathname === item.href
                        ? 'text-accent bg-gray-50'
                        : 'text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
            <div className="px-4 pt-4">
              <Link
                href="/contact-centre-de-medecine-esthetique"
                onClick={() => setIsMobileMenuOpen(false)}
                className="btn-primary w-full"
              >
                Prendre RDV
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header