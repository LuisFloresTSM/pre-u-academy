import { Users, Clock, FileCheck, UserCheck } from "lucide-react"

const benefits = [
  {
    icon: UserCheck,
    title: "Docentes Especializados",
    description: "Profesores con amplia experiencia en exámenes de admisión y metodologías de enseñanza comprobadas.",
  },
  {
    icon: Clock,
    title: "Horarios Flexibles",
    description: "Turnos mañana, tarde y noche. Adaptamos nuestros horarios a tu disponibilidad.",
  },
  {
    icon: FileCheck,
    title: "Simulacros Reales",
    description: "Practica con exámenes que replican las condiciones reales de admisión universitaria.",
  },
  {
    icon: Users,
    title: "Grupos Reducidos",
    description: "Máximo 20 estudiantes por aula para garantizar atención personalizada.",
  },
]

export function Benefits() {
  return (
    <section id="beneficios" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            ¿Por qué elegir Academia Éxito?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Ofrecemos una preparación integral que te garantiza las mejores herramientas para tu ingreso universitario.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className="bg-card p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-border"
            >
              <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <benefit.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">{benefit.title}</h3>
              <p className="text-muted-foreground text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
