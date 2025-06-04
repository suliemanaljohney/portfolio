"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Badge } from "@/components/ui/badge"
import { Images, X, ExternalLink, Github } from "lucide-react"
import AnimatedBackground from "@/components/animated-background"

export default function GalleryPage() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null)

  const projects = [
    {
      id: 1,
      title: "Travel App",
      mainImage: "/Picture10.png?height=300&width=600",
      description: "This multilanguage tourism website is a comprehensive platform designed to help visitors discover and explore various attractions, restaurants, and hotels in a city,The website serves both tourists looking for attractions and administrators managing the content, with a clean interface that prioritizes discoverability and ease of use",
      technologies: ["PHP", "XAMPP Server/ MySQL 5.7","Ajax java Script","Bootstrab"],
      
      images:Array.from({ length: 13 }, (_, i) => `/Picture${i+10}.png`),
      
    },
    {
      id: 2,
      title: "Handicrafts Arts Website: A Bridge Between Heritage and Modernity",
      mainImage: "/Picture1.png?height=300&width=600",
      description: "Handicrafts Arts Website is an integrated digital platform designed to promote and develop traditional and handmade crafts, combining authentic heritage with modern display methods. The website serves as an online marketplace and incubator for artistic creativity, connecting talented artisans with art lovers and collectors around the world",
      technologies: ["PHP", "XAMPP Server/ MySQL 5.7","java Script"],
      images: Array.from({ length: 9 }, (_, i) => `/Picture${i+1}.png`),
     
    },
    {
      id: 3,
      title: "EduArea - Educational Platform",
      mainImage: "/Picture24.png?height=300&width=600",
      description: "EduArea is a comprehensive educational platform built with Spring Boot and PostgreSQL, designed to support courses, tutorials, and interactive features like chat, video services, and live sessions.",
      technologies: ["Java", "Spring Boot 2.7.x", "PostgreSQL", "Spring Security with JWT"],
      images: Array.from({ length: 14 }, (_, i) => `/Picture${i+24}.png`),
      
    },
    {
      id: 4,
      title: "Cheaf Morgan Restaurants",
      mainImage: "/Restaurant1.png?height=300&width=600",
      description: "This website is a restaurant management system designed to allow admins to manage the restaurant's menu, reservations, contact messages, and users. It features a modern and responsive design with animations, Font Awesome icons, and a user-friendly interface. ",
      technologies: ["PHP", "XAMPP Server/ MySQL 5.7","java Script"],
      images: Array.from({ length: 15}, (_, i) => `/Restaurant${i+1}.png`),
    
    },
    {
      id: 5,
      title: "HorizonTravelApp",
      mainImage: "/HorizonTravel 1.png?height=300&width=600",
      description: "Horizon Travels Admin Portal is a web-based application for managing travel journeys, bookings, and users. It provides administrators with tools to manage the complete travel booking system.",
      technologies: ["Python 3.8+", "Flask 2.0+", "XAMPP Server/ MySQL 5.7"],
      images: Array.from({ length: 20}, (_, i) => `/HorizonTravel ${i+1}.png`),
      
    },
    {
      id: 6,
      title: "Data management system for graduate degree holders in the Iraqi Drilling Company",
      mainImage: "/x1.png?height=300&width=600",
      description: "The system aims to manage the data of graduate certificate holders in the Iraqi Drilling Company for the purpose of employment",
      technologies: ["Python 3.8+"," PyQt5", "pandas", "xlsxwriter","FPDF"],
      images: Array.from({ length: 6}, (_, i) => `/x${i+1}.png`),
      demoUrl: "#",
      githubUrl: "#",
    },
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

  const selectedProjectData = selectedProject ? projects.find((p) => p.id === selectedProject) : null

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
            <Images className="h-8 w-8" />
          </div>
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl gradient-text">Project Gallery</h1>
          <p className="mt-4 text-xl text-muted-foreground">Explore my projects with detailed visual showcases</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project) => (
            <motion.div key={project.id} variants={itemVariants}>
              <Card className="overflow-hidden h-full flex flex-col border-2 hover:border-primary transition-all duration-300 hover:shadow-xl group">
                <div className="aspect-video relative overflow-hidden">
                  <Image
                    src={project.mainImage || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <CardHeader className="flex-grow">
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">{project.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.technologies.slice(0, 3).map((tech, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{project.technologies.length - 3}
                      </Badge>
                    )}
                  </div>
                </CardContent>
                <CardFooter className="pt-0">
                  <Button
                    onClick={() => setSelectedProject(project.id)}
                    className="w-full gradient-bg border-0 text-white hover:opacity-90"
                  >
                    View Details
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Project Detail Modal */}
        <Dialog open={selectedProject !== null} onOpenChange={() => setSelectedProject(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <div className="flex items-center justify-between">
                <DialogTitle className="text-2xl gradient-text">{selectedProjectData?.title}</DialogTitle>
                <Button variant="ghost" size="icon" onClick={() => setSelectedProject(null)} className="h-8 w-8">
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </DialogHeader>

            <AnimatePresence mode="wait">
              {selectedProjectData && (
                <motion.div
                  key={selectedProject}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="space-y-4">
                    <p className="text-muted-foreground">{selectedProjectData.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProjectData.technologies.map((tech, index) => (
                        <Badge key={index} variant="secondary">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-3">
                      <Button variant="outline" size="sm" asChild>
                        <a href={selectedProjectData.demoUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          Live Demo
                        </a>
                      </Button>
                      <Button variant="outline" size="sm" asChild>
                        <a href={selectedProjectData.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="mr-2 h-4 w-4" />
                          Source Code
                        </a>
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Project Screenshots</h3>
                    <Carousel className="w-full">
                      <CarouselContent>
                        {selectedProjectData.images.map((image, index) => (
                          <CarouselItem key={index} className="md:basis-1/2">
                            <div className="p-1">
                              <div className="aspect-video relative overflow-hidden rounded-lg border">
                                <Image
                                  src={image || "/placeholder.svg"}
                                  alt={`${selectedProjectData.title} screenshot ${index + 1}`}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                            </div>
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                      <div className="flex justify-center mt-4 gap-2">
                        <CarouselPrevious className="relative" />
                        <CarouselNext className="relative" />
                      </div>
                    </Carousel>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </DialogContent>
        </Dialog>
      </div>
    </>
  )
}
