"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building2, Smartphone, Users } from "lucide-react"
import { motion } from "framer-motion"

const useCases = [
  {
    icon: Building2,
    title: "Bancos",
    subtitle: "Aprobación de préstamos más rápida y precisa",
    description:
      "Automatiza el proceso de evaluación crediticia para préstamos personales, hipotecarios y comerciales con análisis de riesgo en tiempo real.",
    benefits: ["Reducción 80% tiempo aprobación", "Menor índice de morosidad", "Mayor satisfacción del cliente"],
  },
  {
    icon: Smartphone,
    title: "Fintechs",
    subtitle: "Scoring instantáneo para productos digitales",
    description:
      "Integra scoring crediticio avanzado en aplicaciones móviles y plataformas digitales para decisiones instantáneas de crédito.",
    benefits: ["API de respuesta inmediata", "Onboarding digital completo", "Escalabilidad automática"],
  },
  {
    icon: Users,
    title: "Cooperativas",
    subtitle: "Gestión integral de riesgo para socios",
    description:
      "Herramientas especializadas para cooperativas de ahorro y crédito con funcionalidades adaptadas a sus necesidades específicas.",
    benefits: ["Dashboard para directivos", "Reportes regulatorios", "Gestión de garantías"],
  },
]

export function UseCasesSection() {
  return (
    <section className="py-20 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Casos de Uso</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Soluciones para Cada <span className="text-accent">Tipo de Institución</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Adaptamos nuestra tecnología a las necesidades específicas de tu organización
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="glass-card hover:shadow-xl transition-all duration-300 group cursor-pointer h-full">
                <CardContent className="p-8">
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 mb-4">
                      <useCase.icon className="w-8 h-8 text-accent" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">{useCase.title}</h3>
                    <p className="text-primary font-semibold mb-4">{useCase.subtitle}</p>
                  </div>

                  <p className="text-muted-foreground mb-6 text-pretty">{useCase.description}</p>

                  <div className="space-y-2">
                    {useCase.benefits.map((benefit, i) => (
                      <div key={i} className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-success rounded-full mr-3" />
                        <span className="text-foreground">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
