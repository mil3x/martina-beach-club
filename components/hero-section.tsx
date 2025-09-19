"use client"

import { Button } from "@/components/ui/button"
import { PalmTreeLogo } from "@/components/palm-tree-logo"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        poster="/luxury-beach-club-with-palm-trees-and-ocean-view.jpg"
      >
        <source src="/placeholder.mp4" type="video/mp4" />
        {/* Fallback image */}
        <img src="/luxury-beach-club-with-palm-trees-and-ocean-view.jpg" alt="Martina Beach Club" className="w-full h-full object-cover" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 video-overlay" />

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <div className="flex justify-center mb-8">
          <PalmTreeLogo className="w-24 h-24 text-white drop-shadow-lg" />
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-shadow">Martina Beach Club</h1>

        <p className="text-xl md:text-2xl mb-8 text-shadow max-w-2xl mx-auto leading-relaxed">
          Descubre el paraíso tropical donde el lujo se encuentra con la naturaleza. Experiencias exclusivas en la playa
          más hermosa del Caribe.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/reservations">
            <Button size="lg" className="bg-primary hover:bg-secondary text-primary-foreground px-8 py-3 text-lg">
              Reservar Ahora
            </Button>
          </Link>
          <Button
            size="lg"
            variant="outline"
            className="bg-white/20 border-white/30 text-white hover:bg-white hover:text-foreground px-8 py-3 text-lg"
          >
            Más Información
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
