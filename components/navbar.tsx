"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  Menu,
  X,
  Code,
  Home,
  GraduationCap,
  User,
  Zap,
  Briefcase,
  FolderOpen,
  Images,
  Mail,
  MoreHorizontal,
} from "lucide-react"

const routes = [
  { name: "Home", path: "/", icon: <Home className="h-4 w-4" /> },
  { name: "Education", path: "/education", icon: <GraduationCap className="h-4 w-4" /> },
  { name: "About", path: "/about", icon: <User className="h-4 w-4" /> },
  { name: "Skills", path: "/skills", icon: <Zap className="h-4 w-4" /> },
  { name: "Experience", path: "/experience", icon: <Briefcase className="h-4 w-4" /> },
  { name: "Gallery", path: "/gallery", icon: <Images className="h-4 w-4" /> },
  { name: "Contact", path: "/contact", icon: <Mail className="h-4 w-4" /> },
  { name: "More", path: "/more", icon: <MoreHorizontal className="h-4 w-4" /> },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 border-b",
        scrolled
          ? "bg-background/80 backdrop-blur-md shadow-lg border-primary/20"
          : "bg-transparent border-transparent",
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center space-x-2 group">
          <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
            <Code className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold gradient-text">Sulieman Aljohney</span>
        </Link>
        <nav className="hidden lg:flex items-center space-x-4">
          {routes.map((route) => (
            <Link
              key={route.path}
              href={route.path}
              className={cn(
                "flex items-center gap-2 px-3 py-2 text-sm font-medium transition-all duration-300 hover:text-primary relative group rounded-lg hover:bg-primary/10",
                pathname === route.path ? "text-primary bg-primary/10" : "text-muted-foreground",
              )}
            >
              {route.icon}
              {route.name}
              <span
                className={cn(
                  "absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full",
                  pathname === route.path ? "w-full" : "",
                )}
              />
            </Link>
          ))}
          <ThemeToggle />
        </nav>
        <div className="flex lg:hidden items-center">
          <ThemeToggle />
          <Button variant="ghost" size="icon" className="ml-2" onClick={() => setIsOpen(!isOpen)}>
            <Menu className={cn("h-5 w-5 text-primary", isOpen ? "hidden" : "block")} />
            <X className={cn("h-5 w-5 text-primary", isOpen ? "block" : "hidden")} />
            <span className="sr-only">Toggle menu</span>
          </Button>
        </div>
      </div>
      {isOpen && (
        <div className="lg:hidden border-t border-primary/20 bg-background/95 backdrop-blur-md">
          <div className="container flex flex-col space-y-2 py-4">
            {routes.map((route) => (
              <Link
                key={route.path}
                href={route.path}
                className={cn(
                  "flex items-center gap-3 text-sm font-medium transition-colors hover:text-primary px-3 py-2 rounded-lg",
                  pathname === route.path ? "text-primary bg-primary/10" : "text-muted-foreground",
                )}
                onClick={() => setIsOpen(false)}
              >
                {route.icon}
                {route.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
