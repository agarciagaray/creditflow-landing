"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Quote } from "lucide-react"
import { motion } from "framer-motion"

const testimonials = [
  {
    name: "María González",
    role: "CFO, Banco Regional",
    company: "Banco Regional",
    content:
      "MiRiesgo transformó completamente nuestro proceso de evaluación crediticia. Hemos reducido el tiempo de aprobación en un 85% y mejorado significativamente la precisión de nuestras decisiones.",
    rating: 5,
    avatar: "/professional-woman-cfo.png",
  },
  {
    name: "Carlos Mendoza",
    role: "Risk Manager, FinTech Innovadora",
    company: "FinTech Innovadora",
    content:
      "La API de MiRiesgo se integró perfectamente con nuestra plataforma. Ahora podemos ofrecer decisiones de crédito instantáneas a nuestros usuarios con total confianza.",
    rating: 5,
    avatar: "/professional-man-risk-manager.png",
  },
  {
    name: "Ana Rodríguez",
    role: "Directora General, Cooperativa Unidos",
    company: "Cooperativa Unidos",
    content:
      "Como cooperativa, necesitábamos una solución que entendiera nuestras necesidades específicas. MiRiesgo nos ha permitido profesionalizar nuestra gestión de riesgo manteniendo nuestro enfoque humano.",
    rating: 5,
    avatar: "/professional-woman-director.png",
  },
]

const metrics = [
  { value: "500+", label: "Instituciones Confían en Nosotros" },
  { value: "10M+", label: "Evaluaciones Procesadas" },
  { value: "95%", label: "Precisión en Predicciones" },
  { value: "99.9%", label: "Uptime Garantizado" },
]

export function SocialProofSection() {
  return (
    <section id="testimonials" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-success/10 text-success border-success/20">Testimonios</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Lo que Dicen Nuestros <span className="text-primary">Clientes</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Instituciones líderes confían en MiRiesgo para sus decisiones más importantes
          </p>
        </motion.div>

        {/* Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        >
          {metrics.map((metric, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{metric.value}</div>
              <div className="text-muted-foreground text-sm">{metric.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Testimonials */}
        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="glass-card hover:shadow-xl transition-all duration-300 h-full">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <Quote className="w-8 h-8 text-accent mb-4" />
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                      ))}
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-6 text-pretty">"{testimonial.content}"</p>

                  <div className="flex items-center">
                    <img
                      src={testimonial.avatar || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full mr-4"
                    />
                    <div>
                      <div className="font-semibold text-foreground">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                      <div className="text-xs text-accent">{testimonial.company}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Case Study */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <Card className="glass-card border-accent/20">
            <CardContent className="p-8 text-center">
              <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">Caso de Éxito Destacado</Badge>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Banco Regional: 85% Reducción en Tiempo de Aprobación
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto text-pretty">
                Implementación exitosa que resultó en $2.5M en ahorros anuales y mejora del 40% en satisfacción del
                cliente
              </p>
              <div className="grid grid-cols-3 gap-8">
                <div>
                  <div className="text-3xl font-bold text-success">85%</div>
                  <div className="text-sm text-muted-foreground">Reducción Tiempo</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-accent">$2.5M</div>
                  <div className="text-sm text-muted-foreground">Ahorros Anuales</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">40%</div>
                  <div className="text-sm text-muted-foreground">Mejor Satisfacción</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
