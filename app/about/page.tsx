"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Milestone } from "lucide-react"
import AnimatedBackground from "@/components/animated-background"

export default function AboutPage() {
  const journeyData = [
    {
      year: "2014",
      title: "First Steps",
      description:
        "Started learning web development with HTML, CSS, and JavaScript. Built my first static website for a local business.",
    },
    {
      year: "2016",
      title: "Backend Focus",
      description:
        "Discovered my passion for backend development. Started working with PHP and ASP.NET to build RESTful APIs.",
    },
    {
      year: "2018",
      title: "Professional Growth",
      description:
        "Joined a tech startup as a junior backend developer. Worked on scaling services and improving database performance.",
    },
    {
      year: "2020",
      title: "Leadership Role",
      description: "Promoted to lead backend developer. Mentored junior developers and architected new microservices.",
    },
    {
      year: "2022",
      title: "Senior Position",
      description:
        "Became a senior backend developer at IT LAND  company. Leading critical infrastructure projects and implementing best practices.",
    },
    {
      year: "Present",
      title: "Continuous Learning",
      description:
        "Constantly expanding my knowledge in cloud technologies, serverless architectures, and performance optimization.",
    },
  ]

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
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">About Me</h1>
          <p className="mt-4 text-xl text-muted-foreground">My journey in web development and beyond</p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-16 text-center md:text-left"
          >
            <Card className="p-6 md:p-8">
              <CardContent className="p-0 space-y-4">
                <h2 className="text-2xl font-bold">Who I Am</h2>
                <p className="text-muted-foreground">
                  I am Sulieman Aljohney, a passionate Senior ASP.Net Backend Developer with over 5 years of experience in
                  building robust, scalable web applications. My expertise lies in designing efficient backend systems,
                  optimizing database performance, and implementing secure API architectures.
                </p>
                <p className="text-muted-foreground">
                  Throughout my career, I've worked with various technologies and frameworks, always striving to stay at
                  the cutting edge of backend development. I believe in writing clean, maintainable code and following
                  best practices to create solutions that stand the test of time.
                </p>
                <p className="text-muted-foreground">
                  When I'm not coding, I enjoy contributing to open-source projects, mentoring junior developers, and
                  exploring new technologies that can enhance my skill set.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.4 }}>
            <h2 className="text-2xl font-bold mb-8 text-center">My Journey with Web Development</h2>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-border" />

              {/* Timeline items */}
              <div className="space-y-12">
                {journeyData.map((item, index) => (
                  <div key={index} className="relative">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                      viewport={{ once: true }}
                      className={`flex flex-col md:flex-row items-center ${
                        index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                      }`}
                    >
                      {/* Timeline dot */}
                      <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-primary flex items-center justify-center z-10">
                        <Milestone className="h-4 w-4 text-primary-foreground" />
                      </div>

                      {/* Content */}
                      <div className={`w-full md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"} pl-12 md:pl-0`}>
                        <Card className="overflow-hidden">
                          <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-4">
                              <h3 className="text-xl font-bold">{item.title}</h3>
                              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                                {item.year}
                              </span>
                            </div>
                            <p className="text-muted-foreground">{item.description}</p>
                          </CardContent>
                        </Card>
                      </div>

                      {/* Empty space for the other side */}
                      <div className="hidden md:block w-1/2" />
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  )
}
