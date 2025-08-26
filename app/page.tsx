"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, CheckCircle, Globe, Shield, Truck, Users } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { COMPANY_INFO, PRODUCTS } from "@/lib/constants"
import { useLanguage } from "@/contexts/language-context"
import { Navigation } from "@/components/navigation"

export default function HomePage() {
  const { t, language } = useLanguage()

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-background to-muted py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit">
                  {t.home.hero.badge}
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-heading font-bold leading-tight">
                  {t.home.hero.title}
                  <span className="text-primary block">{t.home.hero.titleHighlight}</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">{t.home.hero.description}</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="text-lg px-8">
                  {t.common.viewProducts}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                  {t.common.contactUs}
                </Button>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">15+</div>
                  <div className="text-sm text-muted-foreground">{t.home.hero.stats.experience}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">50+</div>
                  <div className="text-sm text-muted-foreground">{t.home.hero.stats.countries}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">100%</div>
                  <div className="text-sm text-muted-foreground">{t.home.hero.stats.quality}</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10">
                <Image
                  src="/indonesian-vanilla-mangosteen.png"
                  alt="Premium Indonesian agricultural products"
                  width={500}
                  height={600}
                  className="rounded-2xl shadow-2xl"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-full h-full bg-primary/10 rounded-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge variant="outline" className="w-fit mx-auto">
              {t.home.products.badge}
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-heading font-bold">{t.home.products.title}</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{t.home.products.description}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {PRODUCTS.map((product) => (
              <Card
                key={product.id}
                className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20"
              >
                <CardHeader className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={language === "id" ? product.nameId : product.name}
                      width={400}
                      height={300}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-primary/90 text-primary-foreground">{t.home.products.premiumGrade}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <CardTitle className="text-2xl font-heading mb-2">
                      {language === "id" ? product.nameId : product.name}
                    </CardTitle>
                    <CardDescription className="text-base leading-relaxed">
                      {language === "id" ? product.descriptionId : product.description}
                    </CardDescription>
                  </div>
                  <div className="space-y-2">
                    {(language === "id" ? product.featuresId : product.features).slice(0, 3).map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4">
                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
                    >
                      {t.common.learnMore}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold">{t.home.trust.title}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.home.trust.description}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-semibold">{t.home.trust.quality.title}</h3>
              <p className="text-muted-foreground">{t.home.trust.quality.description}</p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Globe className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-semibold">{t.home.trust.global.title}</h3>
              <p className="text-muted-foreground">{t.home.trust.global.description}</p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Truck className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-semibold">{t.home.trust.delivery.title}</h3>
              <p className="text-muted-foreground">{t.home.trust.delivery.description}</p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-semibold">{t.home.trust.support.title}</h3>
              <p className="text-muted-foreground">{t.home.trust.support.description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl lg:text-5xl font-heading font-bold">{t.home.cta.title}</h2>
            <p className="text-xl opacity-90">{t.home.cta.description}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                {t.common.getQuote}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              >
                {t.common.viewProducts}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">IE</span>
                </div>
                <span className="font-heading font-bold text-xl">{COMPANY_INFO.name}</span>
              </div>
              <p className="text-muted-foreground">{COMPANY_INFO.description}</p>
            </div>

            <div className="space-y-4">
              <h4 className="font-heading font-semibold">{t.footer.quickLinks}</h4>
              <div className="space-y-2">
                <Link href="/about" className="block text-muted-foreground hover:text-primary transition-colors">
                  {t.nav.about}
                </Link>
                <Link href="/products" className="block text-muted-foreground hover:text-primary transition-colors">
                  {t.nav.products}
                </Link>
                <Link href="/contact" className="block text-muted-foreground hover:text-primary transition-colors">
                  {t.nav.contact}
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-heading font-semibold">{t.footer.products}</h4>
              <div className="space-y-2">
                {PRODUCTS.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.id}`}
                    className="block text-muted-foreground hover:text-primary transition-colors"
                  >
                    {language === "id" ? product.nameId : product.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-heading font-semibold">{t.footer.contactInfo}</h4>
              <div className="space-y-2 text-muted-foreground">
                <p>{COMPANY_INFO.email}</p>
                <p>{COMPANY_INFO.phone}</p>
                <p>{COMPANY_INFO.address}</p>
              </div>
            </div>
          </div>

          <div className="border-t mt-8 pt-8 text-center text-muted-foreground">
            <p>
              &copy; 2024 {COMPANY_INFO.name}. {t.footer.copyright}
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
