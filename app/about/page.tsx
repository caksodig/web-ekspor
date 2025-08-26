import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Award, Users, Globe, Leaf, Target, Heart } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export const metadata = {
  title: "About Us | Indonesian Premium Exports - Our Story & Mission",
  description:
    "Learn about Indonesian Premium Exports - our commitment to quality, sustainable farming practices, and bringing authentic Indonesian agricultural products to global markets.",
}

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">IE</span>
                </div>
                <span className="font-heading font-bold text-xl">Indonesian Premium Exports</span>
              </Link>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/about" className="text-foreground hover:text-primary transition-colors">
                About Us
              </Link>
              <Link href="/products" className="text-muted-foreground hover:text-primary transition-colors">
                Products
              </Link>
              <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                Contact
              </Link>
              <Button size="sm">Get Quote</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-background to-muted py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <Badge variant="secondary" className="w-fit mx-auto">
              Our Story
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-heading font-bold leading-tight">
              Bringing Indonesia's Finest
              <span className="text-primary block">To The World</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              For over 15 years, we've been dedicated to sharing the exceptional quality and authentic flavors of
              Indonesian agricultural products with international markets.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl lg:text-4xl font-heading font-bold">Our Journey</h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2009, Indonesian Premium Exports began as a small family business with a simple mission: to
                  share the incredible agricultural treasures of Indonesia with the world. What started with a passion
                  for our local vanilla and mangosteen has grown into a trusted international export company.
                </p>
                <p>
                  Today, we work directly with over 200 local farmers across Indonesia, ensuring fair trade practices
                  while maintaining the highest quality standards. Our products reach more than 50 countries, bringing
                  authentic Indonesian flavors to kitchens and markets worldwide.
                </p>
                <p>
                  Every product we export carries with it the rich heritage of Indonesian agriculture and our unwavering
                  commitment to excellence.
                </p>
              </div>
              <Button size="lg" className="text-lg">
                View Our Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
            <div className="relative">
              <Image
                src="/indonesian-farmers-vanilla-plantation.png"
                alt="Indonesian farmers working in vanilla plantation"
                width={500}
                height={600}
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold">Our Mission & Values</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We are driven by our commitment to quality, sustainability, and supporting Indonesian farming communities.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center border-2 hover:border-primary/20 transition-colors">
              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl font-heading">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  To bridge Indonesian agricultural excellence with global markets, ensuring premium quality products
                  reach customers worldwide while supporting local farming communities.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center border-2 hover:border-primary/20 transition-colors">
              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Leaf className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl font-heading">Sustainability</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  We practice sustainable farming methods and fair trade principles, ensuring our operations benefit
                  both the environment and local communities for generations to come.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center border-2 hover:border-primary/20 transition-colors">
              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl font-heading">Community</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  We believe in empowering local farmers through fair partnerships, providing training, and ensuring
                  that our success directly benefits the communities we work with.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold">Our Achievements</h2>
            <p className="text-lg text-muted-foreground">
              Recognition and certifications that validate our commitment to excellence
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-semibold">ISO 22000 Certified</h3>
              <p className="text-muted-foreground">Food safety management system certification</p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Leaf className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-semibold">Organic Certified</h3>
              <p className="text-muted-foreground">Certified organic farming practices</p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Globe className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-semibold">Global Exporter</h3>
              <p className="text-muted-foreground">Serving 50+ countries worldwide</p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-semibold">200+ Farmers</h3>
              <p className="text-muted-foreground">Supporting local farming communities</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold">Ready to Partner With Us?</h2>
            <p className="text-xl opacity-90">
              Join our network of satisfied international customers and experience the quality that makes Indonesian
              agricultural products exceptional.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                Contact Our Team
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              >
                View Products
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
