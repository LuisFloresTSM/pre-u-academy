import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"
import Image from "next/image"

const testimonials = [
  {
    name: "María García",
    university: "Universidad Nacional de Ingeniería",
    image: "/young-latina-woman-student-portrait.jpg",
    quote:
      "Gracias a Academia Éxito logré ingresar a la UNI en mi primer intento. Los profesores son excelentes y el material de estudio está muy bien preparado.",
    career: "Ingeniería Civil",
  },
  {
    name: "Carlos Mendoza",
    university: "Universidad de San Marcos",
    image: "/young-latino-man-student-portrait.jpg",
    quote:
      "Los simulacros fueron clave para mi preparación. Me ayudaron a manejar el tiempo y la presión del examen real. ¡100% recomendado!",
    career: "Medicina Humana",
  },
  {
    name: "Ana Rodríguez",
    university: "Pontificia Universidad Católica",
    image: "/young-woman-student-portrait-smiling.jpg",
    quote:
      "La atención personalizada hizo toda la diferencia. Los profesores siempre estuvieron disponibles para resolver mis dudas.",
    career: "Derecho",
  },
]

const stats = [
  { value: "95%", label: "Tasa de Aprobación" },
  { value: "10+", label: "Años de Experiencia" },
  { value: "+5,000", label: "Estudiantes Exitosos" },
]

export function Testimonials() {
  return (
    <section id="testimonios" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Historias de Éxito</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Conoce a algunos de nuestros estudiantes que lograron su ingreso a las mejores universidades.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="relative overflow-hidden">
              <CardContent className="pt-6">
                <Quote className="h-8 w-8 text-accent/20 absolute top-4 right-4" />
                <div className="flex items-center gap-4 mb-4">
                  <Image
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    width={60}
                    height={60}
                    className="rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-card-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-accent">{testimonial.career}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground text-sm mb-4">{`"${testimonial.quote}"`}</p>
                <p className="text-xs text-primary font-medium">{testimonial.university}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
