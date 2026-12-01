"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Milestone } from "lucide-react"
import AnimatedBackground from "@/components/animated-background"

export default function AboutPage() {
  const journeyData = [
    {
      year: "2014",
      title: "Telecom Engineering at HIAST",
      description:
        "Started my Bachelor's in Telecommunications Engineering at HIAST, and started writing code on the side.",
    },
    {
      year: "2015",
      title: "First Job at Flora",
      description:
        "Joined Flora as a technical trainee and grew into a junior, then mid-level backend developer working on their ERP system.",
    },
    {
      year: "2018",
      title: "Team Leader at IT Land",
      description:
        "Led backend work on 12+ projects for startups and small businesses in e-commerce, logistics and fintech.",
    },
    {
      year: "2022",
      title: "Master's and Freelancing",
      description:
        "Went back to HIAST for a Master's in Telecommunications Engineering while freelancing, mostly for Iraqi Drilling Company.",
    },
    {
      year: "2024",
      title: "Senior Backend Developer at Meta",
      description: "Led the backend of a POS system used by 500+ retail locations and managed a team of 5.",
    },
    {
      year: "Present",
      title: "Core Network Engineer at Smart Route",
      description:
        "Back to telecom: TETRA-MCX interworking and a 5G standalone network with Open5GS and srsRAN.",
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
          <p className="mt-4 text-xl text-muted-foreground">From telecom to backend and back again</p>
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
                  I'm Sulieman Aljohney, a telecom engineer from Damascus who spent most of his career as a backend
                  developer. I have a Bachelor's and a Master's in Telecommunications Engineering from HIAST and about
                  ten years of work behind me, mostly in .NET, with Docker, Kubernetes and CI/CD along the way.
                </p>
                <p className="text-muted-foreground">
                  Right now I'm a core network engineer at Smart Route. I work on the interworking between TETRA and
                  MCX, and on a 5G standalone network built with Open5GS and srsRAN. Before that I led the backend of a
                  POS platform at Meta in Dubai, and ran a backend team at IT Land for four years.
                </p>
                <p className="text-muted-foreground">
                  Outside work I play chess, read a lot, contribute to open source, and keep up with AI research. My
                  Master's thesis was on using deep learning for modulation classification, so that interest stuck.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.4 }}>
            <h2 className="text-2xl font-bold mb-8 text-center">My Journey</h2>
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
