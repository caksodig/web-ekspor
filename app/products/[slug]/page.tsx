import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, ArrowRight, CheckCircle, Star, Truck, Shield, Globe, MessageCircle } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { PRODUCTS } from "@/lib/constants"
import { ProductGallery } from "@/components/product-gallery"
import { notFound } from "next/navigation"

interface ProductPageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.id,
  }))
}

export async function generateMetadata({ params }: ProductPageProps) {
  const product = PRODUCTS.find((p) => p.id === params.slug)

  if (!product) {
    return {
      title: "Product Not Found",
    }
  }

  return {
    title: `${product.name} | Indonesian Premium Exports`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [product.image],
    },
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = PRODUCTS.find((p) => p.id === params.slug)

  if (!product) {
    notFound()
  }

  const otherProducts = PRODUCTS.filter((p) => p.id !== product.id)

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
              <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                About Us
              </Link>
              <Link href="/products" className="text-foreground hover:text-primary transition-colors">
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

      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-muted-foreground hover:text-primary">
              Home
            </Link>
            <span className="text-muted-foreground">/</span>
            <Link href="/products" className="text-muted-foreground hover:text-primary">
              Products
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground font-medium">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Product Details */}
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <div className="space-y-4">
              <ProductGallery product={product} />
            </div>

            {/* Product Info */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">Premium Grade</Badge>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm text-muted-foreground ml-1">(4.9/5)</span>
                  </div>
                </div>
                <h1 className="text-4xl lg:text-5xl font-heading font-bold">{product.name}</h1>
                <p className="text-xl text-muted-foreground leading-relaxed">{product.description}</p>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-heading font-semibold mb-4">Key Features</h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {product.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-lg text-muted-foreground">Price</span>
                    <span className="text-2xl font-bold">{product.price}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button size="lg" className="flex-1 text-lg">
                      Request Quote
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                    <Button size="lg" variant="outline" className="flex-1 text-lg bg-transparent">
                      <MessageCircle className="mr-2 h-5 w-5" />
                      WhatsApp
                    </Button>
                  </div>
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t">
                <div className="text-center space-y-2">
                  <Shield className="h-8 w-8 text-primary mx-auto" />
                  <div className="text-sm font-medium">Quality Assured</div>
                </div>
                <div className="text-center space-y-2">
                  <Truck className="h-8 w-8 text-primary mx-auto" />
                  <div className="text-sm font-medium">Fast Shipping</div>
                </div>
                <div className="text-center space-y-2">
                  <Globe className="h-8 w-8 text-primary mx-auto" />
                  <div className="text-sm font-medium">Worldwide</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Specifications */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-heading font-bold mb-8 text-center">Product Specifications</h2>
            <Card>
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h3 className="text-xl font-heading font-semibold">Quality Standards</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Grade</span>
                        <span className="font-medium">Premium A</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Certification</span>
                        <span className="font-medium">Organic, ISO 22000</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Origin</span>
                        <span className="font-medium">Indonesia</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-xl font-heading font-semibold">Packaging & Shipping</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Minimum Order</span>
                        <span className="font-medium">50 kg</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Packaging</span>
                        <span className="font-medium">Vacuum Sealed</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Shelf Life</span>
                        <span className="font-medium">24 months</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {otherProducts.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl font-heading font-bold">Other Premium Products</h2>
              <p className="text-lg text-muted-foreground">
                Explore our other high-quality Indonesian agricultural exports
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {otherProducts.map((relatedProduct) => (
                <Card key={relatedProduct.id} className="group hover:shadow-lg transition-all duration-300">
                  <CardHeader className="p-0">
                    <div className="relative overflow-hidden rounded-t-lg">
                      <Image
                        src={relatedProduct.image || "/placeholder.svg"}
                        alt={relatedProduct.name}
                        width={400}
                        height={200}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <CardTitle className="text-xl font-heading mb-2">{relatedProduct.name}</CardTitle>
                    <CardDescription className="mb-4">{relatedProduct.description}</CardDescription>
                    <Link href={`/products/${relatedProduct.id}`}>
                      <Button variant="outline" className="w-full bg-transparent">
                        View Details
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Back to Products */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <Link href="/products">
          <Button variant="outline" className="bg-transparent">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to All Products
          </Button>
        </Link>
      </div>
    </div>
  )
}
