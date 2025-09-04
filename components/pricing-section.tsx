"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, Star } from "lucide-react"
import { motion } from "framer-motion"

const plans = [
  {
    name: "Starter",
    subtitle: "Para cooperativas pequeñas",
    price: "$299",
    period: "/mes",
    description: "Ideal para cooperativas con hasta 1,000 socios",
    features: [
      "Hasta 1,000 evaluaciones/mes",
      "Dashboard básico",
      "Reportes estándar",
      "Soporte por email",
      "API básica",
      "Cumplimiento regulatorio",
    ],
    popular: false,
    cta: "Comenzar Prueba",
  },
  {
    name: "Professional",
    subtitle: "Para bancos medianos",
    price: "$899",
    period: "/mes",
    description: "Perfecto para instituciones en crecimiento",
    features: [
      "Hasta 10,000 evaluaciones/mes",
      "Dashboard avanzado",
      "Reportes personalizables",
      "Soporte prioritario 24/7",
      "API completa + webhooks",
      "Análisis predictivo",
      "Integración con core banking",
      "Alertas en tiempo real",
    ],
    popular: true,
    cta: "Demo Personalizada",
  },
  {
    name: "Enterprise",
    subtitle: "Para grandes instituciones",
    price: "Personalizado",
    period: "",
    description: "Solución completa para bancos grandes",
    features: [
      "Evaluaciones ilimitadas",
      "Dashboard ejecutivo",
      "Reportes regulatorios",
      "Soporte dedicado",
      "API enterprise",
      "IA personalizada",
      "Implementación dedicada",
      "SLA garantizado",
      "Consultoría especializada",
    ],
    popular: false,
    cta: "Contactar Ventas",
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">Planes y Precios</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Elige el Plan Perfecto para <span className="text-primary">Tu Institución</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Planes flexibles que se adaptan al tamaño y necesidades de tu organización
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <Badge className="bg-accent text-accent-foreground px-4 py-1">
                    <Star className="w-3 h-3 mr-1" />
                    Más Popular
                  </Badge>
                </div>
              )}

              <Card
                className={`glass-card hover:shadow-xl transition-all duration-300 h-full ${
                  plan.popular ? "border-accent/50 shadow-accent/10" : ""
                }`}
              >
                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl font-bold text-foreground mb-2">{plan.name}</CardTitle>
                  <p className="text-primary font-semibold mb-4">{plan.subtitle}</p>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                  <p className="text-muted-foreground text-sm text-pretty">{plan.description}</p>
                </CardHeader>

                <CardContent className="pt-0">
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <Check className="w-5 h-5 text-success mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-foreground text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    className={`w-full ${
                      plan.popular
                        ? "bg-accent hover:bg-accent/90 text-accent-foreground"
                        : "bg-primary hover:bg-primary/90 text-primary-foreground"
                    }`}
                    size="lg"
                  >
                    {plan.cta}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-4">¿Necesitas una solución personalizada?</p>
          <Button variant="outline" size="lg">
            Hablar con un Especialista
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
