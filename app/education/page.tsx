"use client"

import { motion } from "framer-motion"
import { GraduationCap, Calendar, Award, BookOpen } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import AnimatedBackground from "@/components/animated-background"

export default function EducationPage() {
  const educationData = [
    {
      degree: "Master's Degree",
      field: "Telecommunications Engineering",
      institution: "Higher Institute for Applied Sciences and Technology(Hiast)",
      year: "2022 - 2024",
      description:
        "Improving Modulation Classification Accuracy Using Deep Learning",
      achievements: ["95.5% classification accuracy with custom ResNet & Transformer architecture"],
      color: "from-blue-500 to-purple-600",
    },
    {
      degree: "Bachelor's Degree",
      field: "Telecommunications Engineering",
      institution: "Higher Institute for Applied Sciences and Technology(Hiast)",
      year: "2014 - 2019",
      description:
        "Performance Evaluation of TCP Congestion Control Algorithms",
      achievements: ["Built network simulation models in OPNET"],
      color: "from-green-500 to-teal-600",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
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
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
            <BookOpen className="h-8 w-8" />
          </div>
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl gradient-text">Education</h1>
          <p className="mt-4 text-xl text-muted-foreground">My academic journey and qualifications</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-8 md:gap-12 max-w-4xl mx-auto"
        >
          {educationData.map((item, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="overflow-hidden border-2 hover:border-primary transition-all duration-300 hover:shadow-xl">
                <CardHeader className={`bg-gradient-to-r ${item.color} text-white`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <GraduationCap className="h-8 w-8" />
                      <div>
                        <CardTitle className="text-white">{item.degree}</CardTitle>
                        <CardDescription className="text-white/90 text-lg font-medium">{item.field}</CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-white/90">
                      <Calendar className="h-5 w-5" />
                      <span className="text-sm font-medium">{item.year}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-semibold text-lg text-primary mb-2">{item.institution}</h3>
                      <p className="text-muted-foreground">{item.description}</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Award className="h-5 w-5 text-primary" />
                        <h4 className="font-semibold">Achievements</h4>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {item.achievements.map((achievement, i) => (
                          <Badge key={i} variant="secondary" className="bg-primary/10 text-primary">
                            {achievement}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </>
  )
}
