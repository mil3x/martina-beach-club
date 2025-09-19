"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { PalmTreeLogo } from "@/components/palm-tree-logo"
import { LanguageToggle } from "@/components/language-toggle"
import { Menu, X } from "lucide-react"

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { name: "Sobre Nosotros", href: "#about" },
    { name: "Novedades", href: "#news" },
    { name: "Experiencias", href: "#experiences" },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-md border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left side navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.slice(0, 2).map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-white hover:text-primary transition-colors duration-200 font-medium"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Center logo */}
          <Link href="/" className="flex items-center gap-3 text-white hover:text-primary transition-colors">
            <PalmTreeLogo className="w-8 h-8" />
            <span className="text-xl font-bold">Martina Beach Club</span>
          </Link>

          {/* Right side navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="#experiences"
              className="text-white hover:text-primary transition-colors duration-200 font-medium"
            >
              Experiencias
            </Link>
            <LanguageToggle />
            <Link href="/login">
              <Button
                variant="outline"
                className="bg-white/20 border-white/30 text-white hover:bg-primary hover:border-primary"
              >
                Iniciar Sesión
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-primary"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/10 backdrop-blur-md border-t border-white/20">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block px-3 py-2 text-white hover:text-primary transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="px-3 py-2">
                <LanguageToggle />
              </div>
              <div className="px-3 py-2">
                <Link href="/login">
                  <Button
                    variant="outline"
                    className="w-full bg-white/20 border-white/30 text-white hover:bg-primary hover:border-primary"
                  >
                    Iniciar Sesión
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
