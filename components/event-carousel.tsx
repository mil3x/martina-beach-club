"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ChevronLeft, ChevronRight, Play, Pause, Calendar, MapPin } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface Event {
  id: number
  title: string
  description: string
  date: string
  time: string
  location: string
  image: string
  fullDescription: string
  price: string
}

const events: Event[] = [
  {
    id: 1,
    title: "Sunset Beach Party",
    description: "Una noche mágica con música en vivo y cócteles exclusivos",
    date: "15 Marzo",
    time: "18:00 - 23:00",
    location: "Playa Principal",
    image: "/sunset-beach-party-with-live-music.jpg",
    fullDescription:
      "Únete a nosotros para una experiencia inolvidable mientras el sol se pone sobre el océano. Disfruta de música en vivo de artistas locales, cócteles artesanales preparados por nuestros mixólogos expertos, y una atmósfera mágica que solo Martina Beach Club puede ofrecer.",
    price: "$75 por persona",
  },
  {
    id: 2,
    title: "Cena Gourmet Bajo las Estrellas",
    description: "Experiencia culinaria exclusiva con chef internacional",
    date: "22 Marzo",
    time: "19:30 - 22:30",
    location: "Terraza VIP",
    image: "/elegant-outdoor-dining-under-stars-at-beach-club.jpg",
    fullDescription:
      "Una experiencia gastronómica única preparada por nuestro chef invitado internacional. Menú degustación de 7 tiempos maridado con vinos selectos, todo bajo un cielo estrellado con vista al mar.",
    price: "$150 por persona",
  },
  {
    id: 3,
    title: "Pool Party Tropical",
    description: "Diversión acuática con DJ internacional y shows en vivo",
    date: "29 Marzo",
    time: "14:00 - 20:00",
    location: "Piscina Infinity",
    image: "/tropical-pool-party-with-dj-and-palm-trees.jpg",
    fullDescription:
      "La fiesta más esperada del mes llega a Martina Beach Club. DJ internacional, shows de baile, juegos acuáticos y los mejores cócteles tropicales. Una experiencia que no puedes perderte.",
    price: "$50 por persona",
  },
  {
    id: 4,
    title: "Yoga al Amanecer",
    description: "Sesión de yoga y meditación frente al mar",
    date: "5 Abril",
    time: "06:00 - 07:30",
    location: "Playa Privada",
    image: "/sunrise-beach-yoga.png",
    fullDescription:
      "Comienza tu día con una sesión revitalizante de yoga frente al mar. Instructores certificados te guiarán a través de posturas y técnicas de respiración mientras disfrutas del amanecer más hermoso.",
    price: "$25 por persona",
  },
]

export function EventCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  useEffect(() => {
    if (!isPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % events.length)
    }, 5000) // Change slide every 5 seconds

    return () => clearInterval(interval)
  }, [isPlaying])

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % events.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + events.length) % events.length)
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Próximos Eventos</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Descubre experiencias únicas y momentos inolvidables en Martina Beach Club
          </p>
        </div>

        <div className="relative">
          {/* Main carousel */}
          <div className="relative overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {events.map((event) => (
                <div key={event.id} className="w-full flex-shrink-0">
                  <Card className="border-0 shadow-2xl">
                    <CardContent className="p-0">
                      <div className="grid md:grid-cols-2 gap-0">
                        <div className="relative h-64 md:h-96">
                          <Image
                            src={event.image || "/placeholder.svg"}
                            alt={event.title}
                            fill
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        </div>
                        <div className="p-8 flex flex-col justify-center">
                          <div className="flex items-center gap-2 text-primary mb-2">
                            <Calendar className="w-4 h-4" />
                            <span className="text-sm font-medium">{event.date}</span>
                          </div>
                          <h3 className="text-2xl font-bold text-foreground mb-3">{event.title}</h3>
                          <p className="text-muted-foreground mb-4 leading-relaxed">{event.description}</p>

                          <div className="space-y-2 mb-6">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <span className="font-medium">Horario:</span> {event.time}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <MapPin className="w-4 h-4" />
                              <span>{event.location}</span>
                            </div>
                            <div className="text-lg font-bold text-primary">{event.price}</div>
                          </div>

                          <div className="flex gap-3">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button variant="outline" className="flex-1 bg-transparent">
                                  Ver Detalles
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-2xl">
                                <DialogHeader>
                                  <DialogTitle className="text-2xl text-primary">{event.title}</DialogTitle>
                                  <DialogDescription className="text-base">
                                    {event.date} • {event.time} • {event.location}
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-4">
                                  <div className="relative h-64 rounded-lg overflow-hidden">
                                    <Image
                                      src={event.image || "/placeholder.svg"}
                                      alt={event.title}
                                      fill
                                      className="object-cover"
                                    />
                                  </div>
                                  <p className="text-muted-foreground leading-relaxed">{event.fullDescription}</p>
                                  <div className="flex items-center justify-between pt-4 border-t">
                                    <span className="text-2xl font-bold text-primary">{event.price}</span>
                                    <Link href="/reservations">
                                      <Button className="bg-primary hover:bg-secondary">Reservar Ahora</Button>
                                    </Link>
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                            <Link href="/reservations" className="flex-1">
                              <Button className="w-full bg-primary hover:bg-secondary">Reservar</Button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button variant="outline" size="icon" onClick={prevSlide} className="rounded-full bg-transparent">
              <ChevronLeft className="w-4 h-4" />
            </Button>

            <Button variant="outline" size="icon" onClick={() => setIsPlaying(!isPlaying)} className="rounded-full">
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </Button>

            <Button variant="outline" size="icon" onClick={nextSlide} className="rounded-full bg-transparent">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-4">
            {events.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? "bg-primary" : "bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
