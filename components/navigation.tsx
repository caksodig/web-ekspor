"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useLanguage } from "@/contexts/language-context"
import { LanguageToggle } from "@/components/language-switcher"
import { COMPANY_INFO } from "@/lib/constants"

export function Navigation() {
  const { t } = useLanguage()

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">IE</span>
              </div>
              <span className="font-heading font-bold text-xl">{COMPANY_INFO.name}</span>
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">
              {t.nav.home}
            </Link>
            <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
              {t.nav.about}
            </Link>
            <Link href="/products" className="text-muted-foreground hover:text-primary transition-colors">
              {t.nav.products}
            </Link>
            <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
              {t.nav.contact}
            </Link>
            <LanguageToggle />
            <Button size="sm">{t.nav.getQuote}</Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
