"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Calendar, ArrowRight, User, Tag } from "lucide-react"
import Image from "next/image"

interface BlogPost {
  id: number
  title: string
  excerpt: string
  fullContent: string
  date: string
  image: string
  readTime: string
  author: string
  category: string
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Los Mejores Atardeceres del Caribe",
    excerpt: "Descubre por qué nuestros atardeceres son considerados los más espectaculares de la región.",
    fullContent:
      "En Martina Beach Club, cada atardecer es una obra maestra pintada por la naturaleza. Ubicados en una posición privilegiada frente al mar Caribe, nuestros huéspedes pueden disfrutar de una vista sin obstáculos del horizonte donde el sol se encuentra con el océano.\n\nNuestro equipo de mixólogos ha creado una selección especial de cócteles inspirados en los colores del atardecer. Desde el 'Golden Hour' con tonos dorados hasta el 'Crimson Sky' con matices rojizos, cada bebida captura la esencia mágica de estos momentos únicos.\n\nLa terraza principal se transforma cada tarde en un anfiteatro natural donde la música suave acompaña el espectáculo celestial. Los fotógrafos profesionales están disponibles para capturar estos momentos inolvidables, creando recuerdos que durarán toda la vida.\n\nRecomendamos llegar 30 minutos antes del atardecer para asegurar el mejor lugar y disfrutar plenamente de esta experiencia sensorial única.",
    date: "15 Mar 2024",
    image: "/sunset-beach-party-with-live-music.jpg",
    readTime: "3 min",
    author: "María González",
    category: "Experiencias",
  },
  {
    id: 2,
    title: "Gastronomía Tropical de Clase Mundial",
    excerpt: "Conoce a nuestros chefs y los ingredientes locales que hacen única nuestra propuesta culinaria.",
    fullContent:
      "La cocina de Martina Beach Club es una fusión perfecta entre técnicas culinarias internacionales e ingredientes locales frescos. Nuestro chef ejecutivo, Carlos Mendoza, con más de 15 años de experiencia en restaurantes Michelin, lidera un equipo apasionado por la excelencia gastronómica.\n\nTrabajamos directamente con pescadores locales para garantizar que nuestros mariscos lleguen a la mesa con la máxima frescura. Nuestro huerto orgánico, ubicado a solo 10 minutos del club, nos provee de hierbas aromáticas y vegetales cultivados sin pesticidas.\n\nEl menú degustación 'Sabores del Caribe' es una experiencia culinaria de 7 tiempos que narra la historia gastronómica de la región. Cada plato está cuidadosamente maridado con vinos seleccionados por nuestro sommelier certificado.\n\nOfrecemos también opciones veganas y sin gluten, asegurando que todos nuestros huéspedes puedan disfrutar de una experiencia gastronómica excepcional.",
    date: "10 Mar 2024",
    image: "/elegant-outdoor-dining-under-stars-at-beach-club.jpg",
    readTime: "5 min",
    author: "Chef Carlos Mendoza",
    category: "Gastronomía",
  },
  {
    id: 3,
    title: "Bienestar y Relajación Frente al Mar",
    excerpt: "Explora nuestras actividades de wellness diseñadas para renovar cuerpo y mente.",
    fullContent:
      "El programa de bienestar de Martina Beach Club está diseñado para ofrecer una experiencia holística de relajación y renovación. Nuestras sesiones de yoga al amanecer, dirigidas por instructores certificados, combinan posturas tradicionales con la energía revitalizante del océano.\n\nEl spa al aire libre ofrece tratamientos únicos utilizando ingredientes naturales de la región: exfoliaciones con sal marina, masajes con aceites esenciales de coco y tratamientos faciales con algas marinas frescas.\n\nLas sesiones de meditación en la playa, disponibles al atardecer, incluyen técnicas de respiración consciente y mindfulness, perfectas para desconectar del estrés diario y conectar con la naturaleza.\n\nNuestro programa 'Detox Tropical' combina jugos frescos, comidas ligeras y actividades físicas suaves, diseñado para purificar el cuerpo y la mente durante tu estancia en el paraíso.",
    date: "5 Mar 2024",
    image: "/sunrise-beach-yoga.png",
    readTime: "4 min",
    author: "Ana Rodríguez",
    category: "Bienestar",
  },
]

export function BlogSection() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Nuestro Blog</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Historias, consejos y experiencias desde el paraíso
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Card
              key={post.id}
              className="group hover:shadow-xl transition-all duration-300 border-0 bg-card/80 backdrop-blur-sm"
            >
              <div className="relative h-48 overflow-hidden rounded-t-lg">
                <Image
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="w-4 h-4" />
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readTime} lectura</span>
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <CardDescription className="text-base leading-relaxed mb-4 line-clamp-3">
                  {post.excerpt}
                </CardDescription>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="ghost" className="p-0 h-auto text-primary hover:text-secondary group/btn">
                      Ver más
                      <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <div className="relative h-64 rounded-lg overflow-hidden mb-4">
                        <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
                      </div>
                      <DialogTitle className="text-2xl text-primary mb-2">{post.title}</DialogTitle>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{post.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Tag className="w-4 h-4" />
                          <span>{post.category}</span>
                        </div>
                        <span>{post.readTime} lectura</span>
                      </div>
                    </DialogHeader>
                    <div className="prose prose-lg max-w-none">
                      {post.fullContent.split("\n\n").map((paragraph, index) => (
                        <p key={index} className="text-muted-foreground leading-relaxed mb-4">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="bg-transparent hover:bg-primary hover:text-primary-foreground">
            Ver Todos los Artículos
          </Button>
        </div>
      </div>
    </section>
  )
}
