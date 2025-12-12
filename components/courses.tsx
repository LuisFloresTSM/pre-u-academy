import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Calendar, Zap, Monitor, BookOpen } from "lucide-react"
import Link from "next/link"

const courses = [
  {
    name: "Intensivo",
    description: "Preparación acelerada para quienes tienen poco tiempo antes del examen.",
    duration: "3 meses",
    schedule: "Lunes a Sábado",
    price: "$299",
    priceNote: "/mes",
    icon: Zap,
    featured: true,
    features: ["6 horas diarias", "Material incluido", "Simulacros semanales", "Asesoría personalizada"],
  },
  {
    name: "Regular",
    description: "El programa completo para una preparación sólida y sin prisas.",
    duration: "6 meses",
    schedule: "Lunes a Viernes",
    price: "$199",
    priceNote: "/mes",
    icon: BookOpen,
    featured: false,
    features: ["4 horas diarias", "Material incluido", "Simulacros quincenales", "Tutorías grupales"],
  },
  {
    name: "Virtual",
    description: "Estudia desde casa con clases en vivo y acceso a grabaciones.",
    duration: "6 meses",
    schedule: "Flexible",
    price: "$149",
    priceNote: "/mes",
    icon: Monitor,
    featured: false,
    features: ["Clases en vivo", "Grabaciones 24/7", "Plataforma interactiva", "Soporte en línea"],
  },
]

export function Courses() {
  return (
    <section id="cursos" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Nuestros Programas</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Elige el programa que mejor se adapte a tus necesidades y tiempo disponible.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {courses.map((course) => (
            <Card
              key={course.name}
              className={`relative overflow-hidden transition-all hover:shadow-lg ${
                course.featured ? "border-accent shadow-md scale-105" : ""
              }`}
            >
              {course.featured && (
                <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground">Más Popular</Badge>
              )}
              <CardHeader className="pb-4">
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <course.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-card-foreground">{course.name}</h3>
                <p className="text-muted-foreground text-sm">{course.description}</p>
              </CardHeader>
              <CardContent className="pb-4">
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-3xl font-bold text-primary">{course.price}</span>
                  <span className="text-muted-foreground">{course.priceNote}</span>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{course.schedule}</span>
                  </div>
                </div>
                <ul className="space-y-2">
                  {course.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                      <span className="text-card-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  className={`w-full ${course.featured ? "bg-accent text-accent-foreground hover:bg-accent/90" : ""}`}
                  variant={course.featured ? "default" : "outline"}
                  asChild
                >
                  <Link href="#contacto">Ver Detalles</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
