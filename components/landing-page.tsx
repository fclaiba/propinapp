"use client"

import { ArrowRight, Shield, Zap, Smartphone, BarChart3, QrCode, CreditCard, ChevronRight, Check, Users, Star, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PropinAppLogo } from "@/components/propinapp-logo"

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
}

function FeatureCard({ icon: Icon, title, description }: { icon: React.ElementType; title: string; description: string }) {
  return (
    <div className="group relative flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
    </div>
  )
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="text-3xl font-bold tracking-tight text-primary md:text-4xl">{value}</span>
      <span className="text-sm text-muted-foreground">{label}</span>
    </div>
  )
}

const STEPS = [
  {
    num: "01",
    title: "El restaurante se registra",
    description: "El local crea su cuenta, agrega a sus mozos y genera códigos QR personales para cada uno o por mesa.",
  },
  {
    num: "02",
    title: "El cliente escanea el QR",
    description: "Con la cámara del celular, sin descargar ninguna app. Elige el monto y el método de pago en segundos.",
  },
  {
    num: "03",
    title: "El mozo recibe la propina",
    description: "La propina se acredita al instante en la billetera digital del mozo. Disponible para retirar en cualquier momento.",
  },
]

const TESTIMONIALS = [
  {
    initials: "SG",
    name: "Sofia García",
    role: "Mozo · Café Palermo",
    rating: 5,
    text: "Desde que uso PropinApp mis propinas aumentaron un 40%. Los clientes prefieren el pago digital y yo recibo el dinero al instante.",
  },
  {
    initials: "RM",
    name: "Roberto Martínez",
    role: "Mozo · La Barra Italiana",
    rating: 5,
    text: "El dashboard me ayuda a ver mis mejores turnos y cuánto llevo acumulado. Todo claro y sin sorpresas. Muy recomendable.",
  },
  {
    initials: "LF",
    name: "Laura Fernández",
    role: "Mozo · El Rincón Porteño",
    rating: 5,
    text: "Super fácil de usar. Los clientes escanean el QR y en 30 segundos la propina está en mi cuenta. Genial para el turno noche.",
  },
]

const FOR_WAITERS = [
  "Dashboard personalizado con métricas en tiempo real",
  "Retiro a tu cuenta bancaria en 24–72 horas",
  "Sin comisiones ocultas ni costos de adhesión",
  "Calificaciones y análisis de rendimiento por turno",
  "Compatible con tarjeta, billetera digital y transferencia",
  "Soporte 24/7 por chat y WhatsApp",
]

const FOR_RESTAURANTS = [
  "QR único por mozo o por mesa, según tu preferencia",
  "Panel de administración con reportes por turno",
  "Alta masiva de mozos en minutos",
  "Cero efectivo, cero conflictos con propinas",
  "Integración con sistemas POS (próximamente)",
  "Prueba gratuita por 30 días, sin tarjeta requerida",
]

export function LandingPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
          <PropinAppLogo />
          <nav className="hidden items-center gap-8 md:flex">
            <button onClick={() => scrollTo("como-funciona")} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Cómo funciona
            </button>
            <button onClick={() => scrollTo("restaurantes")} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Restaurantes
            </button>
            <button onClick={() => scrollTo("mozos")} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Mozos
            </button>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => onNavigate("login")} className="text-muted-foreground hover:text-foreground">
              Iniciar sesión
            </Button>
            <Button size="sm" onClick={() => onNavigate("tip")} className="bg-primary text-primary-foreground hover:bg-primary/90">
              Dejar propina
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--color-primary)_0%,transparent_50%)] opacity-[0.07]" />
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-20 md:px-6 md:pt-32 md:pb-28">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              Nuevo: integración con billeteras digitales
            </div>
            <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground md:text-6xl md:leading-[1.1]">
              La propina digital que tus mozos merecen
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
              Eliminá el efectivo de la ecuación. Permitís a tus clientes dejar propinas de forma rápida, segura y transparente con un simple escaneo QR.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" onClick={() => onNavigate("tip")} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto">
                Probar ahora — es gratis
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => onNavigate("login")} className="w-full sm:w-auto">
                Acceder como mozo
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="mx-auto mt-16 flex max-w-2xl items-center justify-center gap-8 rounded-2xl border border-border bg-card p-8 md:gap-16">
            <StatCard value="$2.4M" label="Propinas procesadas" />
            <div className="h-12 w-px bg-border" />
            <StatCard value="12K+" label="Mozos activos" />
            <div className="h-12 w-px bg-border" />
            <StatCard value="99.9%" label="Disponibilidad" />
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section id="como-funciona" className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-6 md:py-28">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Tan simple como escanear un código
            </h2>
            <p className="mt-4 text-pretty text-muted-foreground">
              Tres pasos y la propina llega directo a la billetera del mozo, sin efectivo ni fricción.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <div key={i} className="relative flex flex-col gap-4">
                {i < STEPS.length - 1 && (
                  <div className="absolute right-0 top-8 hidden h-px w-1/2 bg-border md:block translate-x-1/2" />
                )}
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-primary/30 bg-primary/5">
                  <span className="text-xl font-bold text-primary">{step.num}</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="producto" className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-6 md:py-28">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Todo lo que necesitás para gestionar propinas
            </h2>
            <p className="mt-4 text-pretty text-muted-foreground">
              Una plataforma completa que conecta a clientes, mozos y restaurantes en una experiencia sin fricciones.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <FeatureCard icon={QrCode} title="Pago con QR instantáneo" description="El cliente escanea el código QR de la mesa y deja su propina en segundos. Sin descargar ninguna aplicación." />
            <FeatureCard icon={Shield} title="Seguridad de nivel bancario" description="Cifrado de extremo a extremo y cumplimiento con los estándares PCI DSS para proteger cada transacción." />
            <FeatureCard icon={Zap} title="Acreditación inmediata" description="Las propinas se acreditan al instante en la billetera digital del mozo, disponibles para retirar en cualquier momento." />
            <FeatureCard icon={BarChart3} title="Dashboard de análisis" description="Métricas en tiempo real para que cada mozo controle sus ingresos, turnos con mayor rendimiento y tendencias." />
            <FeatureCard icon={Smartphone} title="Experiencia móvil nativa" description="Interfaz optimizada para dispositivos móviles con rendimiento fluido en cualquier navegador moderno." />
            <FeatureCard icon={CreditCard} title="Múltiples medios de pago" description="Compatible con tarjetas de débito, crédito, billeteras digitales y transferencias bancarias." />
          </div>
        </div>
      </section>

      {/* Para Mozos */}
      <section id="mozos" className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-6 md:py-28">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm text-primary">
                <Users className="h-3.5 w-3.5" /> Para mozos
              </div>
              <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                Controlá tus ingresos. Cobrá cuando quieras.
              </h2>
              <p className="mt-4 text-pretty text-muted-foreground leading-relaxed">
                Tu dashboard personal te muestra todo: cuánto ganaste, cuándo lo ganaste y desde qué mesas. Retirá a tu cuenta bancaria cuando quieras, sin intermediarios.
              </p>
              <ul className="mt-8 flex flex-col gap-3">
                {FOR_WAITERS.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 mt-0.5">
                      <Check className="h-3 w-3 text-primary" strokeWidth={3} />
                    </div>
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <Button className="mt-8" size="lg" onClick={() => onNavigate("login")}>
                Crear cuenta de mozo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            {/* Mock dashboard preview */}
            <div className="relative rounded-2xl border border-border bg-card p-6 shadow-xl">
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Tu dashboard</p>
              <div className="grid grid-cols-2 gap-3 mb-4">
                {[
                  { label: "Hoy", value: "$11.500", trend: "+18%" },
                  { label: "Promedio", value: "$1.916", trend: "+5%" },
                  { label: "Rating", value: "4.7 ★", trend: "+0.2" },
                  { label: "Saldo", value: "$124.300", trend: "+12%" },
                ].map((m) => (
                  <div key={m.label} className="rounded-xl border border-border bg-secondary/30 p-3">
                    <p className="text-xs text-muted-foreground">{m.label}</p>
                    <p className="mt-1 text-lg font-bold text-foreground">{m.value}</p>
                    <span className="text-xs font-medium text-primary">{m.trend}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-2">
                {["Mesa 12 · +$2.000 · ★★★★★", "Mesa 7 · +$1.500 · ★★★★", "Mesa 3 · +$3.000 · ★★★★★"].map((tx) => (
                  <div key={tx} className="flex items-center justify-between rounded-xl border border-border bg-secondary/20 px-3 py-2 text-xs text-muted-foreground">
                    {tx}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Para Restaurantes */}
      <section id="restaurantes" className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-6 md:py-28">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            {/* QR mock */}
            <div className="hidden lg:flex flex-col items-center gap-6 rounded-2xl border border-border bg-card p-8 shadow-xl">
              <p className="text-sm font-medium text-muted-foreground">QR de Mesa 12</p>
              <div className="rounded-2xl border-2 border-border bg-background p-5">
                <svg viewBox="0 0 100 100" className="h-40 w-40">
                  {[[5, 5], [65, 5], [5, 65]].map(([x, y], i) => (
                    <g key={i}>
                      <rect x={x} y={y} width={30} height={30} rx={4} fill="currentColor" className="text-foreground" />
                      <rect x={x + 4} y={y + 4} width={22} height={22} rx={2} fill="currentColor" className="text-card" />
                      <rect x={x + 8} y={y + 8} width={14} height={14} rx={1} fill="currentColor" className="text-foreground" />
                    </g>
                  ))}
                  <rect x={40} y={40} width={18} height={18} rx={4} fill="currentColor" className="text-primary" />
                  <text x={49} y={54} textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">P</text>
                </svg>
              </div>
              <p className="text-xs text-muted-foreground text-center">Cada mesa tiene su código único. El cliente escanea y paga.</p>
            </div>
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm text-primary">
                <QrCode className="h-3.5 w-3.5" /> Para restaurantes
              </div>
              <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                Modernizá la experiencia de propinas de tu local
              </h2>
              <p className="mt-4 text-pretty text-muted-foreground leading-relaxed">
                Eliminá el conflicto del vuelto y el efectivo. Ofrecé a tus clientes una experiencia premium de pago de propinas que mejora la satisfacción y aumenta los ingresos de tu equipo.
              </p>
              <ul className="mt-8 flex flex-col gap-3">
                {FOR_RESTAURANTS.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 mt-0.5">
                      <Check className="h-3 w-3 text-primary" strokeWidth={3} />
                    </div>
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <Button className="mt-8" size="lg" variant="outline" onClick={() => onNavigate("login")}>
                Registrar mi restaurante
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonios */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-6 md:py-28">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Lo que dicen nuestros mozos
            </h2>
            <p className="mt-4 text-muted-foreground">
              Miles de mozos ya están cobrando sus propinas de forma digital.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6">
                <Quote className="h-6 w-6 text-primary/40" />
                <p className="text-sm leading-relaxed text-muted-foreground flex-1">{t.text}</p>
                <div className="flex items-center gap-1 mt-2">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className={s < t.rating ? "h-4 w-4 fill-primary text-primary" : "h-4 w-4 text-muted-foreground/20"} />
                  ))}
                </div>
                <div className="flex items-center gap-3 border-t border-border pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-6 md:py-28">
          <div className="relative overflow-hidden rounded-3xl bg-card border border-border p-10 md:p-16 text-center">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--color-primary)_0%,transparent_70%)] opacity-[0.05]" />
            <div className="relative">
              <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                Transformá la experiencia de propinas en tu restaurante
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty text-muted-foreground">
                Unite a los miles de establecimientos que ya están digitalizando sus propinas con PropinApp. Gratis los primeros 30 días.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button size="lg" onClick={() => onNavigate("tip")} className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Probar gratis ahora
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline" onClick={() => onNavigate("login")}>
                  Ver dashboard de mozo
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
          <div className="grid gap-8 md:grid-cols-4 mb-10">
            <div>
              <PropinAppLogo size="sm" />
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                La plataforma fintech que digitaliza la experiencia de pago de propinas. Simple, segura e instantánea.
              </p>
            </div>
            {[
              { title: "Producto", links: ["Cómo funciona", "Seguridad", "Precios", "API"] },
              { title: "Empresa", links: ["Acerca de", "Blog", "Prensa", "Carreras"] },
              { title: "Legal", links: ["Términos de uso", "Privacidad", "Cookies", "Cumplimiento"] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="mb-4 text-sm font-semibold text-foreground">{col.title}</h4>
                <ul className="flex flex-col gap-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <button className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                        {link}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
            <p className="text-sm text-muted-foreground">© 2026 PropinApp. Todos los derechos reservados.</p>
            <p className="text-sm text-muted-foreground">Hecho en Argentina 🇦🇷</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
