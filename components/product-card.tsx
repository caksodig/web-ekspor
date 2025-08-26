import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, CheckCircle, Star } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

interface Product {
  id: string
  name: string
  nameId: string
  description: string
  descriptionId: string
  image: string
  features: string[]
  featuresId: string[]
  price: string
  priceId: string
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/20 overflow-hidden">
      <CardHeader className="p-0">
        <div className="relative overflow-hidden">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            width={400}
            height={300}
            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-4 left-4">
            <Badge className="bg-primary/90 text-primary-foreground">Premium Grade</Badge>
          </div>
          <div className="absolute top-4 right-4">
            <div className="flex items-center gap-1 bg-background/90 rounded-full px-2 py-1">
              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
              <span className="text-xs font-medium">4.9</span>
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        <div>
          <CardTitle className="text-2xl font-heading mb-2 group-hover:text-primary transition-colors">
            {product.name}
          </CardTitle>
          <CardDescription className="text-base leading-relaxed line-clamp-3">{product.description}</CardDescription>
        </div>

        <div className="space-y-2">
          {product.features.slice(0, 3).map((feature, index) => (
            <div key={index} className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
              <span className="text-sm text-muted-foreground">{feature}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-4 border-t">
          <div>
            <p className="text-sm text-muted-foreground">Starting from</p>
            <p className="font-semibold text-lg">{product.price}</p>
          </div>
          <Link href={`/products/${product.id}`}>
            <Button
              variant="outline"
              className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
            >
              View Details
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
