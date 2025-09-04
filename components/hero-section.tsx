"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Play, Shield, TrendingUp, Zap } from "lucide-react"
import { motion } from "framer-motion"

export function HeroSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-hero opacity-90" />

      {/* Animated background particles */}
      {mounted && (
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-accent/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Number.POSITIVE_INFINITY,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      )}

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <Badge className="mb-6 bg-accent/20 text-accent border-accent/30">
              <Zap className="w-4 h-4 mr-2" />
              IA Avanzada para Riesgo Crediticio
            </Badge>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 text-balance">
              Revoluciona la <span className="text-accent">Gestión de Riesgo</span> Crediticio
            </h1>

            <p className="text-xl md:text-2xl text-white/90 mb-8 text-pretty max-w-2xl">
              La plataforma integral que automatiza el análisis crediticio, reduce riesgos y acelera decisiones
              financieras con IA avanzada
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-4">
                Solicitar Demo Gratuita
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 text-lg px-8 py-4 bg-transparent"
              >
                <Play className="mr-2 h-5 w-5" />
                Ver Características
              </Button>
            </div>

            {/* Social proof logos */}
            <div className="flex flex-wrap items-center gap-6 opacity-80">
              <p className="text-white/70 text-sm">Confían en nosotros:</p>
              <div className="flex items-center gap-6">
                <div className="text-white/60 font-semibold">BBVA</div>
                <div className="text-white/60 font-semibold">Santander</div>
                <div className="text-white/60 font-semibold">Banorte</div>
                <div className="text-white/60 font-semibold">HSBC</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Dashboard mockup */}
            <div className="glass-card p-6 rounded-2xl">
              <div className="bg-white/10 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-semibold">Panel de Riesgo Crediticio</h3>
                  <Badge className="bg-success/20 text-success border-success/30">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    95% Precisión
                  </Badge>
                </div>

                {/* Mock chart */}
                <div className="h-32 bg-white/5 rounded-lg mb-4 flex items-end justify-around p-4">
                  {[65, 78, 45, 89, 67, 92, 76].map((height, i) => (
                    <div key={i} className="bg-accent rounded-t" style={{ height: `${height}%`, width: "12px" }} />
                  ))}
                </div>

                {/* Mock metrics */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-accent">500+</div>
                    <div className="text-xs text-white/70">Instituciones</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-success">90%</div>
                    <div className="text-xs text-white/70">Reducción Tiempo</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">99.9%</div>
                    <div className="text-xs text-white/70">Uptime</div>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-white/70 text-sm">
                <Shield className="w-4 h-4" />
                Seguridad Bancaria • Compliance Total
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
