"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bot, TrendingUp, Shield } from "lucide-react"
import { motion } from "framer-motion"

const benefits = [
  {
    icon: Bot,
    title: "Automatización Inteligente",
    description: "Reduce 90% el tiempo de evaluación crediticia",
    metric: "90%",
    color: "text-accent",
  },
  {
    icon: TrendingUp,
    title: "Análisis Predictivo",
    description: "IA que predice riesgo con 95% de precisión",
    metric: "95%",
    color: "text-success",
  },
  {
    icon: Shield,
    title: "Cumplimiento Regulatorio",
    description: "100% conforme con normativas locales e internacionales",
    metric: "100%",
    color: "text-primary",
  },
]

export function BenefitsSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Beneficios Clave</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Transforma tu Gestión de Riesgo
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Potencia tu institución financiera con tecnología de vanguardia
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="glass-card hover:shadow-2xl transition-all duration-300 group cursor-pointer h-full">
                <CardContent className="p-8 text-center">
                  <div className="mb-6">
                    <div className="w-16 h-16 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <benefit.icon className={`w-8 h-8 ${benefit.color}`} />
                    </div>
                  </div>

                  <div className={`text-4xl font-bold ${benefit.color} mb-2`}>{benefit.metric}</div>

                  <h3 className="text-xl font-semibold text-foreground mb-3">{benefit.title}</h3>

                  <p className="text-muted-foreground text-pretty">{benefit.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
