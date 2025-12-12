import { GraduationCap, MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="bg-primary-foreground p-2 rounded-lg">
                <GraduationCap className="h-6 w-6 text-primary" />
              </div>
              <span className="font-bold text-xl">Academia Éxito</span>
            </Link>
            <p className="text-primary-foreground/70 text-sm mb-4">
              Más de 10 años formando a los futuros profesionales del país. Tu éxito es nuestra misión.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="#beneficios"
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  Beneficios
                </Link>
              </li>
              <li>
                <Link
                  href="#cursos"
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  Cursos
                </Link>
              </li>
              <li>
                <Link
                  href="#metodologia"
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  Metodología
                </Link>
              </li>
              <li>
                <Link
                  href="#testimonios"
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  Testimonios
                </Link>
              </li>
              <li>
                <Link href="#" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Preguntas Frecuentes
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span className="text-primary-foreground/70">Av. Universidad 1234, Centro Histórico, Lima</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                <a
                  href="tel:+51999999999"
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  +51 999 999 999
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                <a
                  href="mailto:info@academiaexito.edu"
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  info@academiaexito.edu
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Horario de Atención</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70">
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0" />
                <span>Lunes a Viernes: 7am - 9pm</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0" />
                <span>Sábados: 8am - 6pm</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0" />
                <span>Domingos: 9am - 1pm</span>
              </li>
            </ul>
            <div className="mt-6">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3901.9660695396803!2d-77.03!3d-12.05!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDAzJzAwLjAiUyA3N8KwMDEnNDguMCJX!5e0!3m2!1ses!2spe!4v1234567890"
                width="100%"
                height="120"
                style={{ border: 0, borderRadius: "8px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de Academia Éxito"
              />
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Academia Éxito. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
