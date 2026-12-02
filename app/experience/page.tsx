"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building, Calendar, MapPin } from "lucide-react"
import AnimatedBackground from "@/components/animated-background"

export default function ExperiencePage() {
  const experiences = [
    {
      company: "Smart Route",
      position: "Core Network Engineer",
      period: "Dec 2025 - Present",
      location: "Damascus, Syria",
      description:
        "I'm on the core network team, working on two tracks. The first is the Interworking Function (IWF) between TETRA and MCX/MCPTT, so TETRA radio users and broadband MCX users can talk in group and private calls. I work on the signaling and media side and on how users, groups and call flows map between the two systems. The second is a 5G standalone network built with Open5GS and srsRAN: setting up and troubleshooting the core functions (AMF, SMF, UPF, NRF, AUSF, UDM), managing subscribers, and running end-to-end tests in the lab.",
      technologies: ["TETRA", "MCX / MCPTT", "IWF", "Open5GS", "srsRAN", "5G SA", "SIP", "Docker", "Linux"],
    },
    {
      company: "Meta",
      position: "Senior Backend Developer",
      period: "2024 - 2025",
      location: "Dubai, UAE",
      description:
        "Led development of an enterprise Point of Sale (POS) system serving 500+ retail locations with real-time inventory sync. Architected microservices using .NET Core and achieved 99.99% availability. Cut payment transaction latency by 30%, managed a team of 5, and set up monitoring and alerting with Prometheus and Grafana.",
      technologies: [".NET Core", "Microservices", "Docker", "Kubernetes", "Prometheus", "Grafana"],
    },
    {
      company: "Self-employed",
      position: "Freelance Backend Developer",
      period: "2022 - 2024",
      location: "Damascus, Syria",
      description:
        "Freelanced while doing my Master's. For Iraqi Drilling Company (IDC) I built a password management system that gives every user one unique, rotating password, a graduate certificate verification system, and a training course attendance system. Across projects I handled API design, microservices, cloud setup, containers, CI/CD and performance tuning.",
      technologies: ["ASP.NET Core", "Microsoft SQL Server", "REST APIs", "Docker", "CI/CD"],
    },
    {
      company: "IT Land",
      position: "Team Leader",
      period: "2018 - 2022",
      location: "Damascus, Syria",
      description:
        "Delivered more than 12 backend projects for startups and small businesses in e-commerce, logistics and fintech. Designed REST APIs and microservices on AWS and Azure, moved apps to Docker, and set up CI/CD with GitHub Actions and Jenkins. Integrated Stripe and PayPal, and made a logistics platform 40% faster by fixing slow queries and adding caching.",
      technologies: ["ASP.NET Core", "ASP.NET Boilerplate", "Microsoft SQL Server", "Docker", "Kubernetes", "AWS", "Azure", "Jenkins"],
    },
    {
      company: "Flora",
      position: "Technical Trainee to Mid-Level Backend Developer",
      period: "2015 - 2018",
      location: "Damascus, Syria",
      description:
        "Started as a trainee and moved up to junior, then mid-level backend developer. Built and maintained backend services for Flora's ERP system, refactored legacy .NET code, and raised test coverage from 45% to 80%. Wrote API endpoints, SQL queries and stored procedures, and helped deploy apps on IIS and Azure.",
      technologies: ["ASP.NET MVC", "ASP.NET Web API", "Microsoft SQL Server", "IIS", "Azure", "Git"],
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
