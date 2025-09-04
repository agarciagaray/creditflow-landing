"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, Eye, BarChart3, Plug, Shield, Users } from "lucide-react"
import { motion } from "framer-motion"

const features = [
  {
    icon: Brain,
    title: "Scoring Crediticio Avanzado",
    description: "Algoritmos de ML para evaluación precisa de riesgo crediticio con análisis de múltiples variables",
  },
  {
    icon: Eye,
    title: "Monitoreo en Tiempo Real",
    description: "Alertas automáticas de cambios en perfiles crediticios y detección temprana de riesgos",
  },
  {
    icon: BarChart3,
    title: "Reportes Personalizables",
    description: "Dashboard con métricas clave y KPIs adaptados a las necesidades de tu institución",
  },
  {
    icon: Plug,
    title: "API Robusta",
    description: "Integración fácil con sistemas existentes mediante APIs RESTful y webhooks",
  },
  {
    icon: Shield,
    title: "Seguridad Bancaria",
    description: "Encriptación nivel militar y compliance total con regulaciones financieras",
  },
  {
    icon: Users,
    title: "Análisis Comportamental",
    description: "Patrones de pago y predicción de morosidad basada en comportamiento histórico",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">Características Principales</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Tecnología de Vanguardia para <span className="text-primary">Decisiones Inteligentes</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Descubre las funcionalidades que hacen de MiRiesgo la plataforma líder en gestión de riesgo crediticio
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="glass-card hover:shadow-xl transition-all duration-300 group cursor-pointer h-full border-border/50">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-foreground mb-3">{feature.title}</h3>

                  <p className="text-muted-foreground text-sm text-pretty">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
