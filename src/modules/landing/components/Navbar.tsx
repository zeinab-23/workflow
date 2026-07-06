"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import { Link } from "@/i18n/routing"
import { Button } from "@/components/atoms/Button"
import { ThemeToggle } from "@/components/molecules/ThemeToggle"
import { LanguageSwitcher } from "@/components/molecules/LanguageSwitcher"
import { Logo } from "@/components/atoms/Logo"
import { Menu, X } from "lucide-react"

export function Navbar() {
  const t = useTranslations("Index")
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { href: "/", label: t("navHome") },
    { href: "#about", label: t("navAbout") },
    { href: "#features", label: t("navFeatures") },
    { href: "#pricing", label: t("navPricing") },
    { href: "#contact", label: t("footerContact") },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-950 backdrop-blur-lg dark:backdrop-blur-none border-b border-gray-100 dark:border-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-12">
            <Link href="/" className="flex items-center">
              <Logo />
            </Link>
            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link, idx) => (
                <Link key={idx} href={link.href} className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-2 mr-2 rtl:ml-2 rtl:mr-0">
              <ThemeToggle />
              <LanguageSwitcher />
            </div>
            <Link href="/login" className="hidden lg:block text-sm font-medium text-gray-900 dark:text-gray-100 hover:text-primary transition-colors">
              {t("navLogin")}
            </Link>
            <Button size="sm" href="/signup" className="hidden lg:flex rounded-full shadow-md shadow-primary/20">
              {t("navSignup")}
            </Button>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 text-gray-600 dark:text-gray-300 hover:text-primary transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-950 px-4 py-6 space-y-6 shadow-xl">
          <div className="flex flex-col gap-4">
            {navLinks.map((link, idx) => (
              <Link 
                key={idx} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-base font-medium text-gray-900 dark:text-gray-100 hover:text-primary transition-colors px-2 py-1"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="h-px bg-gray-100 dark:bg-gray-800 w-full" />
          <div className="flex items-center gap-4 px-2">
            <ThemeToggle />
            <LanguageSwitcher />
          </div>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button size="lg" variant="outline" href="/login" className="w-full justify-center" onClick={() => setIsOpen(false)}>
              {t("navLogin")}
            </Button>
            <Button size="lg" href="/signup" className="w-full justify-center" onClick={() => setIsOpen(false)}>
              {t("navSignup")}
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
