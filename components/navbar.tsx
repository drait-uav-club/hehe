"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Menu, X, Search, Plane } from "lucide-react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // === Configure your social links here ===
  // If any value is an empty string, that icon will be hidden.
  const socialLinks = {
    facebook: "https://www.facebook.com/share/19RBUXrhzF/?mibextid=wwXIfr", // update if you have a different FB page
    linkedin: "https://www.linkedin.com/company/uav-club-drait/", // <-- PUT YOUR CORRECT LINKEDIN URL HERE (e.g. "https://www.linkedin.com/company/your-company/"). If empty, LinkedIn icon will be hidden.
    youtube: "https://youtube.com/@uavclubdrait?si=w9NE9PziMyab9Fcf",
    instagram: "https://www.instagram.com/uav_dr.ait?igsh=MW1hZTRkamhoZmJ3eA==",
  }
  // ========================================

  const navItems = [
    { name: "HOME", href: "/" },
    { name: "COMPETITIONS", href: "/competitions" },
    { name: "TEAM", href: "/team" },
    { name: "BLOG", href: "/blog" },
    { name: "PROJECTS", href: "/projects" },
    { name: "TIMELINE", href: "/timeline" },
    { name: "ABOUT US", href: "/about" },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-black/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-rounded-full flex items-center justify-center">
              <Plane className="w-6 h-6 text-white" />
              <img src="/club-logo.png" alt="UAV Club Logo" className="w-8 h-8 object-contain" />
            </div>
            <span className="text-xl font-bold text-white">UAV CLUB</span>
          </Link>

          {/* Social Icons (desktop) */}
          <div className="hidden md:flex items-center space-x-4">
            {socialLinks.facebook && (
              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="UAV Club Facebook"
              >
                <img
                  src="/facebook-logo.png"
                  alt="Facebook"
                  className="w-6 h-6 rounded-lg hover:opacity-80 transition-opacity cursor-pointer"
                />
              </a>
            )}

            {socialLinks.linkedin && (
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="UAV Club LinkedIn"
              >
                <img
                  src="/linkedin-logo.png"
                  alt="LinkedIn"
                  className="w-6 h-6 rounded-lg hover:opacity-80 transition-opacity cursor-pointer"
                />
              </a>
            )}

            {socialLinks.youtube && (
              <a
                href={socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="UAV Club YouTube"
              >
                <img
                  src="/youtube-logo.png"
                  alt="YouTube"
                  className="w-6 h-6 rounded-lg hover:opacity-80 transition-opacity cursor-pointer"
                />
              </a>
            )}

            {socialLinks.instagram && (
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="UAV Club Instagram"
              >
                <img
                  src="/instagram-logo.png"
                  alt="Instagram"
                  className="w-6 h-6 rounded-lg hover:opacity-80 transition-opacity cursor-pointer"
                />
              </a>
            )}
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-sky-300" />
              <Input
                placeholder="Search..."
                className="pl-10 bg-white/10 border-sky-300/30 text-white placeholder-sky-300 focus:border-sky-300"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-sky-300 hover:text-white transition-colors relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-sky-400 transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-black/95 backdrop-blur-md rounded-lg mt-2 p-4"
          >
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block py-2 text-sky-300 hover:text-white transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}

            <div className="flex items-center space-x-4 mt-4 pt-4 border-t border-sky-300/20">
              {socialLinks.facebook && (
                <a
                  href={socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="UAV Club Facebook"
                >
                  <img
                    src="/facebook-logo.png"
                    alt="Facebook"
                    className="w-6 h-6 rounded-lg hover:opacity-80 transition-opacity cursor-pointer"
                  />
                </a>
              )}

              {socialLinks.linkedin && (
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="UAV Club LinkedIn"
                >
                  <img
                    src="/linkedin-logo.png"
                    alt="LinkedIn"
                    className="w-6 h-6 rounded-lg hover:opacity-80 transition-opacity cursor-pointer"
                  />
                </a>
              )}

              {socialLinks.youtube && (
                <a
                  href={socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="UAV Club YouTube"
                >
                  <img
                    src="/youtube-logo.png"
                    alt="YouTube"
                    className="w-6 h-6 rounded-lg hover:opacity-80 transition-opacity cursor-pointer"
                  />
                </a>
              )}

              {socialLinks.instagram && (
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="UAV Club Instagram"
                >
                  <img
                    src="/instagram-logo.png"
                    alt="Instagram"
                    className="w-6 h-6 rounded-lg hover:opacity-80 transition-opacity cursor-pointer"
                  />
                </a>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  )
}
