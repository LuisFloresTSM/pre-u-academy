import Image from "next/image"
import { Award } from "lucide-react"

const teachers = [
  {
    name: "Dr. Roberto Sánchez",
    specialty: "Matemáticas y Razonamiento",
    experience: "15 años",
    image: "/professional-male-professor-portrait-latino.jpg",
  },
  {
    name: "Lic. Patricia Flores",
    specialty: "Lenguaje y Comunicación",
    experience: "12 años",
    image: "/professional-female-professor-portrait-latina.jpg",
  },
  {
    name: "Ing. Miguel Torres",
    specialty: "Física y Química",
    experience: "10 años",
    image: "/professional-male-engineer-professor-portrait.jpg",
  },
  {
    name: "Lic. Carmen Vargas",
    specialty: "Historia y Geografía",
    experience: "8 años",
    image: "/professional-female-teacher-portrait-smiling.jpg",
  },
]

export function Teachers() {
  return (
    <section id="docentes" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Nuestro Equipo Docente</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Profesionales comprometidos con tu éxito académico.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {teachers.map((teacher) => (
            <div key={teacher.name} className="text-center group">
              <div className="relative mb-4 mx-auto w-32 h-32 md:w-40 md:h-40">
                <Image
                  src={teacher.image || "/placeholder.svg"}
                  alt={teacher.name}
                  fill
                  className="rounded-full object-cover border-4 border-border group-hover:border-accent transition-colors"
                />
              </div>
              <h4 className="font-semibold text-foreground mb-1">{teacher.name}</h4>
              <p className="text-sm text-primary mb-1">{teacher.specialty}</p>
              <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
                <Award className="h-3 w-3" />
                <span>{teacher.experience}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
