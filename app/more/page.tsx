"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Book, Code, Gamepad2, Globe, Headphones, Laptop, Palette } from "lucide-react"
import AnimatedBackground from "@/components/animated-background"

export default function MorePage() {
  const languages = [
    { name: "Arabic", level: 100, native: true },
    { name: "English", level: 90, native: false },
    { name: "French", level: 60, native: false },
  ]

  const interests = [
    { name: "Open Source", icon: <Code className="h-5 w-5" /> },
    { name: "Reading", icon: <Book className="h-5 w-5" /> },
    { name: "Music", icon: <Headphones className="h-5 w-5" /> },
    { name: "Gaming", icon: <Gamepad2 className="h-5 w-5" /> },
    { name: "Design", icon: <Palette className="h-5 w-5" /> },
    { name: "Technology", icon: <Laptop className="h-5 w-5" /> },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <>
      <AnimatedBackground />
      <div className="container py-12 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">More About Me</h1>
          <p className="mt-4 text-xl text-muted-foreground">Languages I speak and things I'm passionate about</p>
        </motion.div>

        <div className="grid gap-12 md:gap-16">
          {/* Languages */}
          <section>
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-2xl font-bold mb-8 text-center"
            >
              Languages
            </motion.h2>
            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-2xl mx-auto">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="h-5 w-5 text-primary" />
                    Spoken Languages
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {languages.map((language, index) => (
                    <motion.div key={index} variants={itemVariants} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{language.name}</span>
                          {language.native && (
                            <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">Native</span>
                          )}
                        </div>
                        <span className="text-sm text-muted-foreground">{language.level}%</span>
                      </div>
                      <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${language.level}%` }}></div>
                      </div>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </section>

          {/* Interests */}
          <section>
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-2xl font-bold mb-8 text-center"
            >
              Interests
            </motion.h2>
            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-3xl mx-auto">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {interests.map((interest, index) => (
                  <motion.div key={index} variants={itemVariants}>
                    <Card className="border-2 hover:border-primary transition-all duration-300">
                      <CardContent className="p-6 flex flex-col items-center text-center">
                        <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                          {interest.icon}
                        </div>
                        <h3 className="font-medium">{interest.name}</h3>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </section>
        </div>
      </div>
    </>
  )
}
