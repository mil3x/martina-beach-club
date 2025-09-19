"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Textarea } from "@/components/ui/textarea"
import { CalendarIcon, Users, MapPin, Clock } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { cn } from "@/lib/utils"

interface ReservationData {
  fullName: string
  email: string
  phone: string
  visitDate: Date | undefined
  numberOfGuests: string
  reservationType: string
  specialRequests: string
}

const reservationTypes = [
  { value: "piscina", label: "Acceso a Piscina", description: "Disfruta de nuestra piscina infinity con vista al mar" },
  {
    value: "camastros",
    label: "Camastros en la Playa",
    description: "Relájate en nuestros cómodos camastros frente al océano",
  },
  { value: "camas", label: "Camas Balinesas", description: "Experiencia VIP en nuestras exclusivas camas balinesas" },
  {
    value: "cabana",
    label: "Cabaña Privada",
    description: "Máxima privacidad en tu propia cabaña con servicio personalizado",
  },
  { value: "evento", label: "Evento Especial", description: "Reserva para eventos y celebraciones especiales" },
]

export function ReservationForm() {
  const [formData, setFormData] = useState<ReservationData>({
    fullName: "",
    email: "",
    phone: "",
    visitDate: undefined,
    numberOfGuests: "",
    reservationType: "",
    specialRequests: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (field: keyof ReservationData, value: string | Date | undefined) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    console.log("Reservation submitted:", formData)
    setIsSubmitted(true)
    setIsSubmitting(false)
  }

  const isFormValid = () => {
    return (
      formData.fullName.trim() !== "" &&
      formData.email.trim() !== "" &&
      formData.phone.trim() !== "" &&
      formData.visitDate !== undefined &&
      formData.numberOfGuests !== "" &&
      formData.reservationType !== ""
    )
  }

  if (isSubmitted) {
    return (
      <Card className="max-w-2xl mx-auto shadow-xl border-0 bg-card/95 backdrop-blur-sm">
        <CardContent className="p-12 text-center">
          <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-primary mb-4">¡Reserva Confirmada!</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Gracias por elegir Martina Beach Club. Hemos recibido tu reserva y te contactaremos pronto para confirmar
            todos los detalles de tu experiencia.
          </p>
          <div className="bg-muted/50 rounded-lg p-4 mb-6">
            <p className="text-sm text-muted-foreground">
              <strong>Número de reserva:</strong> MBC-{Math.random().toString(36).substr(2, 9).toUpperCase()}
            </p>
          </div>
          <Button onClick={() => (window.location.href = "/")} className="bg-primary hover:bg-secondary">
            Volver al Inicio
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="max-w-2xl mx-auto shadow-xl border-0 bg-card/95 backdrop-blur-sm">
      <CardHeader className="text-center">
        <CardTitle className="text-3xl text-primary">Formulario de Reserva</CardTitle>
        <CardDescription className="text-base">
          Completa todos los campos para garantizar tu reserva en Martina Beach Club
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground border-b border-border pb-2">Información Personal</h3>

            <div className="space-y-2">
              <Label htmlFor="fullName">Nombre Completo *</Label>
              <Input
                id="fullName"
                type="text"
                placeholder="Tu nombre completo"
                value={formData.fullName}
                onChange={(e) => handleInputChange("fullName", e.target.value)}
                required
                className="bg-background"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Correo Electrónico (Gmail) *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@gmail.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                  className="bg-background"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Número de Teléfono *</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  required
                  className="bg-background"
                />
              </div>
            </div>
          </div>

          {/* Reservation Details */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground border-b border-border pb-2">
              Detalles de la Reserva
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Día de la Visita *</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal bg-background",
                        !formData.visitDate && "text-muted-foreground",
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.visitDate ? format(formData.visitDate, "PPP", { locale: es }) : "Selecciona la fecha"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={formData.visitDate}
                      onSelect={(date) => handleInputChange("visitDate", date)}
                      disabled={(date) => date < new Date()}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <Label htmlFor="numberOfGuests">Número de Visitantes *</Label>
                <Select
                  value={formData.numberOfGuests}
                  onValueChange={(value) => handleInputChange("numberOfGuests", value)}
                >
                  <SelectTrigger className="bg-background">
                    <SelectValue placeholder="Selecciona cantidad" />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <SelectItem key={num} value={num.toString()}>
                        {num} {num === 1 ? "persona" : "personas"}
                      </SelectItem>
                    ))}
                    <SelectItem value="10+">Más de 10 personas</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Tipo de Reserva *</Label>
              <Select
                value={formData.reservationType}
                onValueChange={(value) => handleInputChange("reservationType", value)}
              >
                <SelectTrigger className="bg-background">
                  <SelectValue placeholder="Selecciona el tipo de experiencia" />
                </SelectTrigger>
                <SelectContent>
                  {reservationTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      <div className="flex flex-col">
                        <span className="font-medium">{type.label}</span>
                        <span className="text-xs text-muted-foreground">{type.description}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Show selected reservation type details */}
            {formData.reservationType && (
              <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    {formData.reservationType === "piscina" && <Users className="w-4 h-4 text-primary" />}
                    {formData.reservationType === "camastros" && <MapPin className="w-4 h-4 text-primary" />}
                    {formData.reservationType === "camas" && <Clock className="w-4 h-4 text-primary" />}
                    {formData.reservationType === "cabana" && <MapPin className="w-4 h-4 text-primary" />}
                    {formData.reservationType === "evento" && <Users className="w-4 h-4 text-primary" />}
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">
                      {reservationTypes.find((type) => type.value === formData.reservationType)?.label}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {reservationTypes.find((type) => type.value === formData.reservationType)?.description}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="specialRequests">Solicitudes Especiales (Opcional)</Label>
              <Textarea
                id="specialRequests"
                placeholder="¿Hay algo especial que debemos saber? Alergias, celebraciones, preferencias..."
                value={formData.specialRequests}
                onChange={(e) => handleInputChange("specialRequests", e.target.value)}
                className="bg-background min-h-[100px]"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-6 border-t border-border">
            <Button
              type="submit"
              className="w-full bg-primary hover:bg-secondary text-primary-foreground py-3 text-lg"
              disabled={!isFormValid() || isSubmitting}
            >
              {isSubmitting ? "Procesando Reserva..." : "Enviar Reserva"}
            </Button>
            <p className="text-xs text-muted-foreground text-center mt-3">
              * Todos los campos marcados son obligatorios. Te contactaremos dentro de 24 horas para confirmar tu
              reserva.
            </p>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
