import { ClipboardCheck, BookOpen, Target, Trophy } from "lucide-react"

const steps = [
  {
    icon: ClipboardCheck,
    title: "Diagnóstico Inicial",
    description: "Evaluamos tu nivel actual para crear un plan de estudio personalizado.",
    step: "01",
  },
  {
    icon: BookOpen,
    title: "Aprendizaje Estructurado",
    description: "Clases teóricas y prácticas con material didáctico actualizado.",
    step: "02",
  },
  {
    icon: Target,
    title: "Práctica Intensiva",
    description: "Simulacros y ejercicios que replican el examen de admisión real.",
    step: "03",
  },
  {
    icon: Trophy,
    title: "Éxito Garantizado",
    description: "Acompañamiento hasta el día del examen y celebración de tu ingreso.",
    step: "04",
  },
]

export function Methodology() {
  return (
    <section id="metodologia" className="py-16 md:py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Nuestra Metodología</h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-pretty">
            Un proceso probado que ha llevado a miles de estudiantes a alcanzar su sueño universitario.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-primary-foreground/20 -translate-y-1/2" />

          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={step.title} className="relative text-center">
                <div className="bg-primary-foreground text-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 relative z-10">
                  <step.icon className="h-8 w-8" />
                </div>
                <div className="text-accent font-bold text-sm mb-2">{step.step}</div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-primary-foreground/70 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
