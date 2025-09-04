"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 w-full z-50 glass border-b border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-primary">MiRiesgo</h1>
            </div>
          </div>

          <nav className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#features" className="text-foreground hover:text-accent transition-colors">
                Características
              </a>
              <a href="#pricing" className="text-foreground hover:text-accent transition-colors">
                Precios
              </a>
              <a href="#testimonials" className="text-foreground hover:text-accent transition-colors">
                Testimonios
              </a>
              <a href="#contact" className="text-foreground hover:text-accent transition-colors">
                Contacto
              </a>
            </div>
          </nav>

          <div className="hidden md:block">
            <div className="ml-4 flex items-center md:ml-6 space-x-4">
              <Button variant="ghost" className="text-foreground hover:text-primary-foreground hover:bg-accent">
                Iniciar Sesión
              </Button>
              <Button className="bg-primary hover:bg-accent text-primary-foreground">Demo Gratuita</Button>
            </div>
          </div>

          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 glass-card mt-2 rounded-lg">
              <a href="#features" className="block px-3 py-2 text-foreground hover:text-accent">
                Características
              </a>
              <a href="#pricing" className="block px-3 py-2 text-foreground hover:text-accent">
                Precios
              </a>
              <a href="#testimonials" className="block px-3 py-2 text-foreground hover:text-accent">
                Testimonios
              </a>
              <a href="#contact" className="block px-3 py-2 text-foreground hover:text-accent">
                Contacto
              </a>
              <div className="pt-4 pb-3 border-t border-white/10">
                <Button variant="ghost" className="w-full mb-2">
                  Iniciar Sesión
                </Button>
                <Button className="w-full bg-primary hover:bg-accent">Demo Gratuita</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
