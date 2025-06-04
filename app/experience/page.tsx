"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building, Calendar, MapPin } from "lucide-react"
import AnimatedBackground from "@/components/animated-background"

export default function ExperiencePage() {
  const experiences = [
    {
      company: "IT Land ",
      position: "Senior Backend Developer",
      period: "2020 - 2022",
      location: "Damascus,Syria",
      description:
        "Leading the development of scalable microservices architecture for the company's flagship product. Optimizing database performance and implementing CI/CD pipelines. Mentoring junior developers and conducting code reviews.",
      technologies: ["ASP.Net Core", "ASP.Net blazor","ASP.NET Boilerplate " ,"Microsoft SQl Server","Gitlab", "Docker", "Kubernetes", "AWS"],
    },
    {
      company: "IT Land  ",
      position: "Backend Developer",
      period: "2018 - 2020",
      location: "Damascus,Syria",
      description:
        "Developed and maintained RESTful APIs for data processing applications. Implemented real-time data synchronization between distributed systems. Improved system performance by 40% through database optimization.",
      technologies: ["ASP.Net MVC", "ASP.Net Core", "Microsoft SQl Server", , "Docker"],
    },
    {
      company: "no-company",
      position: "Junior Developer",
      period: "2015 - 2018",
      location: "Damascus,Syria",
      description:
        "Developed full-stack web applications for diverse clients as a freelance engineer. Designed and implemented robust backend systems using C#, PHP, and Spring Boot, while also building responsive frontend interfaces with modern frameworks. Led end-to-end integration of RESTful APIs with dynamic UIs, ensuring seamless user experiences across the entire application stack",
      technologies: ["JavaScript","asp.net Webform", "Asp.Net Web API", "Asp.Net core","ASP.Net boilerplate", "Microsoft SQL Server", "Xampp-MySQL","PostgreSQL"],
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
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">Experience</h1>
          <p className="mt-4 text-xl text-muted-foreground">My professional journey and work history</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-8 max-w-4xl mx-auto"
        >
          {experiences.map((exp, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="overflow-hidden border-2 hover:border-primary transition-all duration-300">
                <CardHeader className="bg-muted/50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Building className="h-5 w-5 text-primary" />
                      <CardTitle>{exp.company}</CardTitle>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm">{exp.period}</span>
                    </div>
                  </div>
                  <CardDescription className="flex items-center gap-1 mt-1">
                    <MapPin className="h-3 w-3" />
                    <span>{exp.location}</span>
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">{exp.position}</h3>
                    <p className="text-muted-foreground">{exp.description}</p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {exp.technologies.map((tech, i) => (
                        <Badge key={i} variant="secondary">
                          {tech}
                        </Badge>
                      ))}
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
