"use client"

import Image from "next/image"
import { Card } from "@/components/ui/card"
import { useState } from "react"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"

interface MosaicImage {
  id: number
  src: string
  alt: string
  title: string
  description: string
  size: "small" | "medium" | "large"
}

const mosaicImages: MosaicImage[] = [
  {
    id: 1,
    src: "/luxury-beach-club-with-palm-trees-and-ocean-view.jpg",
    alt: "Vista panorámica del club",
    title: "Vista Panorámica",
    description: "Disfruta de vistas espectaculares al océano desde cualquier punto del club",
    size: "large",
  },
  {
    id: 2,
    src: "/elegant-outdoor-dining-under-stars-at-beach-club.jpg",
    alt: "Cena elegante al aire libre",
    title: "Experiencia Gastronómica",
    description: "Sabores exquisitos bajo las estrellas",
    size: "medium",
  },
  {
    id: 3,
    src: "/tropical-pool-party-with-dj-and-palm-trees.jpg",
    alt: "Piscina infinity",
    title: "Piscina Infinity",
    description: "Relájate en nuestra piscina con vista infinita al mar",
    size: "medium",
  },
  {
    id: 4,
    src: "/sunset-beach-party-with-live-music.jpg",
    alt: "Atardecer en la playa",
    title: "Atardeceres Mágicos",
    description: "Cada atardecer es una experiencia única",
    size: "small",
  },
  {
    id: 5,
    src: "/sunrise-beach-yoga.png",
    alt: "Yoga en la playa",
    title: "Bienestar y Relajación",
    description: "Conecta con la naturaleza en nuestras sesiones de yoga",
    size: "small",
  },
  {
    id: 6,
    src: "/luxury-beach-cabana-with-ocean-view.jpg",
    alt: "Cabaña privada",
    title: "Cabañas Privadas",
    description: "Tu espacio exclusivo frente al mar",
    size: "medium",
  },
  {
    id: 7,
    src: "/placeholder-vhzb1.png",
    alt: "Experiencia de realidad virtual",
    title: "Realidad Virtual Marina",
    description: "Sumérgete en experiencias inmersivas del océano con tecnología VR",
    size: "small",
  },
]

export function ImageMosaic() {
  const [selectedImage, setSelectedImage] = useState<MosaicImage | null>(null)

  const getSizeClasses = (size: string) => {
    switch (size) {
      case "large":
        return "md:col-span-2 md:row-span-2 h-64 md:h-full"
      case "medium":
        return "md:col-span-1 md:row-span-1 h-48"
      case "small":
        return "md:col-span-1 md:row-span-1 h-32"
      default:
        return "h-48"
    }
  }

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Experiencias Visuales</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Descubre la belleza de Martina Beach Club a través de nuestras experiencias más memorables
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 md:grid-rows-3 gap-4 h-auto md:h-96">
          {mosaicImages.map((image) => (
            <Dialog key={image.id}>
              <DialogTrigger asChild>
                <Card
                  className={`${getSizeClasses(
                    image.size,
                  )} relative overflow-hidden cursor-pointer group border-0 shadow-lg hover:shadow-xl transition-all duration-300`}
                >
                  <Image src={image.src || "/placeholder.svg"} alt={image.alt} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="font-bold text-lg mb-1">{image.title}</h3>
                    <p className="text-sm opacity-90">{image.description}</p>
                  </div>
                </Card>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh] p-0">
                <div className="relative">
                  <div className="relative h-96 md:h-[500px]">
                    <Image src={image.src || "/placeholder.svg"} alt={image.alt} fill className="object-cover" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-primary mb-2">{image.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{image.description}</p>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  )
}
