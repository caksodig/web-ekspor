"use client"

import { useState } from "react"
import Image from "next/image"
import { Card } from "@/components/ui/card"

interface Product {
  id: string
  name: string
  image: string
}

interface ProductGalleryProps {
  product: Product
}

export function ProductGallery({ product }: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0)

  // For demo purposes, we'll create multiple views of the same product
  const images = [
    product.image,
    product.image, // In a real app, these would be different angles/views
    product.image,
  ]

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <Card className="overflow-hidden">
        <div className="relative aspect-square">
          <Image src={images[selectedImage] || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
        </div>
      </Card>

      {/* Thumbnail Images */}
      <div className="grid grid-cols-3 gap-4">
        {images.map((image, index) => (
          <Card
            key={index}
            className={`overflow-hidden cursor-pointer transition-all duration-200 ${
              selectedImage === index
                ? "ring-2 ring-primary ring-offset-2"
                : "hover:ring-2 hover:ring-primary/50 hover:ring-offset-2"
            }`}
            onClick={() => setSelectedImage(index)}
          >
            <div className="relative aspect-square">
              <Image
                src={image || "/placeholder.svg"}
                alt={`${product.name} view ${index + 1}`}
                fill
                className="object-cover"
              />
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
