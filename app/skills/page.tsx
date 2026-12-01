"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import AnimatedBackground from "@/components/animated-background"

export default function SkillsPage() {
  const hardSkills = [
    { name: "C# / .NET Core / ASP.NET", level: 95 },
    { name: "RESTful APIs & Microservices", level: 95 },
    { name: "Microsoft SQL Server", level: 85 },
    { name: "Open5GS / 5G Core", level: 75 },
    { name: "srsRAN", level: 70 },
    { name: "TETRA / MCX (MCPTT) Interworking", level: 70 },
    { name: "Docker", level: 85 },
    { name: "Kubernetes", level: 75 },
    { name: "AWS / Azure", level: 80 },
    { name: "CI/CD (GitHub Actions, Jenkins)", level: 85 },
    { name: "Java / Spring Boot", level: 75 },
    { name: "Python / Flask", level: 75 },
    { name: "Prometheus / Grafana", level: 75 },
    { name: "TensorFlow / PyTorch", level: 70 },
  ]

  const softSkills = [
    "Problem Solving",
    "Communication",
    "Team Leadership",
    "Project Management",
    "Time Management",
    "Adaptability",
    "Critical Thinking",
    "Attention to Detail",
    "Mentoring",
    "Conflict Resolution",
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">Skills</h1>
          <p className="mt-4 text-xl text-muted-foreground">My technical expertise and professional competencies</p>
        </motion.div>

        <div className="grid gap-12 md:gap-16">
          {/* Hard Skills */}
          <section>
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-2xl font-bold mb-8 text-center"
            >
              Technical Skills
            </motion.h2>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid gap-6 sm:grid-cols-2"
            >
              {hardSkills.map((skill, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="font-medium">{skill.name}</h3>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} className="h-2" />
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </section>

          {/* Soft Skills */}
          <section>
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-2xl font-bold mb-8 text-center"
            >
              Soft Skills
            </motion.h2>
            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-3xl mx-auto">
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">Professional Competencies</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {softSkills.map((skill, index) => (
                      <motion.div key={index} variants={itemVariants}>
                        <Badge variant="secondary" className="px-3 py-1 text-sm">
                          {skill}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </section>
        </div>
      </div>
    </>
  )
}
