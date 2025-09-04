import { Badge } from "@/components/ui/badge"
import { Shield, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">MiRiesgo</h3>
            <p className="text-primary-foreground/80 mb-6 max-w-md text-pretty">
              La plataforma líder en gestión de riesgo crediticio para instituciones financieras modernas.
            </p>

            <div className="flex flex-wrap gap-4 mb-6">
              <Badge className="bg-accent/20 text-accent border-accent/30">
                <Shield className="w-3 h-3 mr-1" />
                ISO 27001
              </Badge>
              <Badge className="bg-accent/20 text-accent border-accent/30">
                <Shield className="w-3 h-3 mr-1" />
                SOC 2
              </Badge>
              <Badge className="bg-accent/20 text-accent border-accent/30">
                <Shield className="w-3 h-3 mr-1" />
                GDPR
              </Badge>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Producto</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>
                <a href="#features" className="hover:text-accent transition-colors">
                  Características
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-accent transition-colors">
                  Precios
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  API
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Integraciones
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Seguridad
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contacto</h4>
            <ul className="space-y-3 text-primary-foreground/80">
              <li className="flex items-center">
                <Mail className="w-4 h-4 mr-2" />
                <a href="mailto:info@miriesgo.com" className="hover:text-accent transition-colors">
                  info@miriesgo.com
                </a>
              </li>
              <li className="flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                <a href="tel:+525555555555" className="hover:text-accent transition-colors">
                  +52 55 5555 5555
                </a>
              </li>
              <li className="flex items-start">
                <MapPin className="w-4 h-4 mr-2 mt-1" />
                <span>Ciudad de México, México</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-primary-foreground/60 text-sm">© 2024 MiRiesgo. Todos los derechos reservados.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-primary-foreground/60 hover:text-accent text-sm transition-colors">
              Términos de Servicio
            </a>
            <a href="#" className="text-primary-foreground/60 hover:text-accent text-sm transition-colors">
              Política de Privacidad
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
