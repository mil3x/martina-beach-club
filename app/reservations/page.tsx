import { ReservationForm } from "@/components/reservation-form"
import { PalmTreeLogo } from "@/components/palm-tree-logo"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ReservationsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-secondary/10">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <Button variant="ghost" className="text-foreground hover:text-primary">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Volver al Inicio
              </Button>
            </Link>
            <Link href="/" className="flex items-center gap-3 text-primary">
              <PalmTreeLogo className="w-8 h-8" />
              <span className="text-xl font-bold">Martina Beach Club</span>
            </Link>
            <div className="w-32" /> {/* Spacer for centering */}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Reserva tu Experiencia</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Completa el formulario para reservar tu lugar en el paraíso. Todos los campos son obligatorios.
          </p>
        </div>

        <ReservationForm />
      </div>
    </div>
  )
}
