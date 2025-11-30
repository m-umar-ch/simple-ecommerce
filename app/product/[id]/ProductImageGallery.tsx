"use client"

import { useState } from "react"
import Image from "next/image"
import type { StaticImageData } from "next/image"

interface ProductImageGalleryProps {
  images: StaticImageData[]
  productName: string
}

export function ProductImageGallery({ images, productName }: ProductImageGalleryProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)

  if (!images || images.length === 0) {
    return (
      <div className="bg-muted rounded-lg overflow-hidden aspect-square">
        <Image
          src="/placeholder.svg"
          alt={productName}
          width={600}
          height={600}
          className="w-full h-full object-cover"
        />
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="bg-muted rounded-lg overflow-hidden aspect-[4/3] max-h-[600px]">
        <Image
          src={images[selectedImageIndex] || images[0]}
          alt={`${productName} - Image ${selectedImageIndex + 1}`}
          width={700}
          height={525}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImageIndex(index)}
              className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition ${
                selectedImageIndex === index
                  ? "border-primary ring-2 ring-primary/20"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <Image
                src={image}
                alt={`${productName} - Thumbnail ${index + 1}`}
                width={80}
                height={80}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

