"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, ChevronDown, Code, Database, Server, Zap, Globe, Shield } from "lucide-react"
import AnimatedBackground from "@/components/animated-background"

export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scrollToMotivation = () => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const features = [
    { icon: <Server className="h-6 w-6" />, title: "Backend Development", color: "text-blue-500" },
    { icon: <Database className="h-6 w-6" />, title: "Database Design", color: "text-green-500" },
    { icon: <Code className="h-6 w-6" />, title: "API Development", color: "text-purple-500" },
    { icon: <Shield className="h-6 w-6" />, title: "Security", color: "text-red-500" },
    { icon: <Zap className="h-6 w-6" />, title: "Performance", color: "text-yellow-500" },
    { icon: <Globe className="h-6 w-6" />, title: "Scalability", color: "text-indigo-500" },
  ]

  return (
    <>
      <AnimatedBackground />
      <section className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-chart-1/5" />
        <div className="container px-4 md:px-6 relative z-10">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col justify-center space-y-6"
            >
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium"
                >
                  👋 Welcome to my portfolio
                </motion.div>
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                  <span className="gradient-text">Sulieman Aljohney</span>
                </h1>
                <p className="text-xl text-muted-foreground">
                  <span className="text-primary font-semibold">ASP.Net Senior Backend Developer</span> passionate about building
                  robust, scalable systems
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button asChild className="gradient-bg border-0 text-white hover:opacity-90">
                  <Link href="/contact">
                    Contact Me <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  asChild
                  className="border-primary text-primary hover:bg-primary hover:text-white"
                >
                  <Link href="/gallery">View Projects</Link>
                </Button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mx-auto lg:ml-auto"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-chart-1 rounded-full blur-2xl opacity-20 animate-pulse" />
                <div className="relative w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] lg:w-[400px] lg:h-[400px] rounded-full overflow-hidden border-4 border-primary shadow-2xl">
                  <Image
                    src="suliemanaljohney.png?height=400&width=400"
                    alt="Sulieman Aljohney"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <Button
            variant="ghost"
            size="icon"
            onClick={scrollToMotivation}
            className="rounded-full border border-primary/20 hover:border-primary"
          >
            <ChevronDown className="h-6 w-6 text-primary" />
            <span className="sr-only">Scroll down</span>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">What I Do</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Specializing in backend development with expertise across multiple technologies and frameworks
            </p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
                  <CardContent className="p-6 text-center">
                    <div
                      className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-background shadow-md mb-4 ${feature.color}`}
                    >
                      {feature.icon}
                    </div>
                    <h3 className="font-semibold">{feature.title}</h3>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section ref={scrollRef} className="py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-chart-1/5">
              <CardContent className="p-8 md:p-12 text-center space-y-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                  <Zap className="h-8 w-8" />
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl gradient-text">
                  Motivation
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  My passion for backend development stems from a deep fascination with building robust, scalable
                  systems that power modern applications. I believe that a strong foundation is essential for any
                  successful digital product, and I take pride in creating that foundation through clean code, efficient
                  algorithms, and thoughtful architecture.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Every day, I strive to learn something new and push the boundaries of what's possible in backend
                  development. My goal is to create solutions that not only meet the immediate needs of users but are
                  also maintainable and adaptable for the future.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </>
  )
}
