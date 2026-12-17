import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Check,
  Clock,
  CreditCard,
  Lightbulb,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Radio,
  ShieldCheck,
  Speaker,
  Star,
  Wrench,
  X,
  Zap,
} from 'lucide-react'

const PHONE_DISPLAY = '+34 625 34 54 40'
const PHONE_TEL = 'tel:+34625345440'
const WHATSAPP = '34625345440'
const MAPS_QUERY = 'https://www.google.com/maps/search/?api=1&query=Ambrosio+Company+S.L.+Alfafar&hl=es'
const DIRECTIONS =
  'https://www.google.com/maps/dir/?api=1&destination=Ambrosio+Company+S.L.+C%2F+del+Mestre+Serrano+9+46910+Alfafar+Valencia'
const INSTAGRAM = 'https://www.instagram.com/ambroscompany/'

function Reveal({ children, delay = 0, className = '' }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

function Logo({ dark = false }) {
  return (
    <a href="#inicio" className="flex items-center gap-3" aria-label="Ambrosio Company S.L. — inicio">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-amb-ink text-amb-volt">
        <Zap size={24} strokeWidth={2.2} aria-hidden />
      </span>
      <span className="leading-none">
        <span
          className={`block font-display text-[22px] font-bold uppercase tracking-wide ${dark ? 'text-amb-paper' : 'text-amb-ink'}`}
        >
          Ambrosio Company
        </span>
        <span className={`mt-1 block font-mono text-[10px] uppercase tracking-[0.18em] ${dark ? 'text-amb-paper/60' : 'text-amb-slate'}`}>
          Montajes eléctricos · S.L.
        </span>
      </span>
    </a>
  )
}

function Stars({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-0.5 text-amb-volt ${className}`} role="img" aria-label="5 de 5 estrellas">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} size={16} fill="currentColor" strokeWidth={0} aria-hidden />
      ))}
    </span>
  )
}

const NAV = [
  ['Servicios', '#servicios'],
  ['Eventos', '#eventos'],
  ['Opiniones', '#opiniones'],
  ['Zona de trabajo', '#zona'],
  ['Contacto', '#contacto'],
]

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-amb-line bg-amb-paper/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-shell items-center justify-between gap-4 px-5 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegación principal">
          {NAV.map(([label, href]) => (
            <a key={href} href={href} className="text-[15px] font-medium text-amb-ink/80 transition-colors hover:text-amb-ink">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={PHONE_TEL}
            className="hidden items-center gap-2 rounded-full bg-amb-ink px-4 py-2.5 font-mono text-sm font-semibold text-white transition-transform duration-150 hover:-translate-y-px active:translate-y-0 sm:inline-flex"
          >
            <Phone size={16} aria-hidden />
            {PHONE_DISPLAY}
          </a>
          <a
            href={PHONE_TEL}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-amb-ink text-white sm:hidden"
            aria-label={`Llamar al ${PHONE_DISPLAY}`}
          >
            <Phone size={19} aria-hidden />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-amb-line text-amb-ink lg:hidden"
          >
            {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-amb-line bg-amb-paper px-5 py-3 lg:hidden" aria-label="Navegación móvil">
          {NAV.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="block border-b border-amb-line/60 py-3.5 font-display text-xl font-semibold uppercase tracking-wide last:border-0"
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="inicio" className="overflow-hidden">
      <div className="mx-auto grid max-w-shell items-center gap-10 px-5 pt-10 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:pt-16">
        <div className="lg:col-span-6">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-amb-slate">
            Alfafar · Benetússer — l&apos;Horta Sud, Valencia
          </p>
          <h1 className="mt-4 font-display text-[52px] font-bold uppercase leading-[0.95] tracking-tight sm:text-7xl lg:text-[84px]">
            Tu electricista en Alfafar, <span className="text-amb-volt-dark">desde 2007</span>
          </h1>
          <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-amb-slate">
            Instalación, reparación y mantenimiento eléctrico para viviendas y locales. Trabajo claro, presupuesto
            antes de empezar y pago con tarjeta.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={PHONE_TEL}
              className="inline-flex items-center gap-2 rounded-full bg-amb-volt px-6 py-3.5 text-base font-bold text-amb-ink shadow-[0_10px_24px_rgba(242,183,5,0.35)] transition-transform duration-150 hover:-translate-y-px active:translate-y-0"
            >
              <Phone size={18} aria-hidden />
              Llamar ahora
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center gap-2 rounded-full border-2 border-amb-ink/15 bg-white px-6 py-3 text-base font-semibold text-amb-ink transition-colors hover:border-amb-ink/40"
            >
              Ver servicios
              <ArrowRight size={18} aria-hidden />
            </a>
          </div>
          <p className="mt-6 font-mono text-sm text-amb-slate">
            <span className="font-semibold text-amb-ink">{PHONE_DISPLAY}</span> · Lun–Vie 08:00–14:00 / 15:00–18:00
          </p>
        </div>

        <div className="relative lg:col-span-6">
          <Reveal>
            <div className="overflow-hidden rounded-[24px] bg-amb-deep">
              <img
                src="/images/ambrosio/hero.jpg"
                alt="Electricista trabajando en una instalación de iluminación en una vivienda"
                className="aspect-[4/5] w-full object-cover sm:aspect-[5/5] lg:aspect-[4/5]"
                loading="eager"
              />
            </div>
          </Reveal>
          <Reveal delay={0.15} className="absolute -bottom-5 left-5 right-5 sm:right-auto sm:max-w-[320px]">
            <div className="rounded-2xl border border-amb-line bg-white p-4 shadow-[0_18px_40px_rgba(19,26,34,0.16)]">
              <div className="flex items-center justify-between gap-3">
                <Stars />
                <span className="font-mono text-sm font-semibold">5,0 / 5</span>
              </div>
              <p className="mt-2 text-sm leading-snug text-amb-slate">
                Valoración en Google. <span className="font-medium text-amb-ink">«Muy buen electricista»</span> — V
                Lliri
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="mx-auto max-w-shell px-5 lg:px-8">
        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-y border-amb-line py-8 lg:mt-20 lg:grid-cols-4">
          {[
            ['2007', 'Empresa fundada el 2 de febrero'],
            ['5,0 ★', 'En Google (2 reseñas)'],
            ['Tarjeta', 'Pago con tarjeta aceptado'],
            ["L'Horta Sud", 'Alfafar · Benetússer y alrededores'],
          ].map(([value, label]) => (
            <div key={label}>
              <dt className="order-2 mt-1 block text-sm text-amb-slate">{label}</dt>
              <dd className="font-display text-3xl font-bold uppercase leading-none sm:text-4xl">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

const SERVICE_CARDS = [
  {
    icon: Wrench,
    title: 'Reparación y mantenimiento',
    text: 'Reparación, conservación y mantenimiento eléctrico. Localizamos la avería y dejamos la instalación funcionando.',
    points: ['Averías y fallos de suministro', 'Conservación y mantenimiento', 'Revisión de instalaciones existentes'],
  },
  {
    icon: ShieldCheck,
    title: 'Cuadros y protecciones',
    text: 'Cuadro general, protecciones y mecanismos nuevos o sustituidos, con las conexiones hechas y probadas.',
    points: ['Cuadro eléctrico y protecciones', 'Puntos de luz y enchufes', 'Sustitución de mecanismos'],
  },
  {
    icon: Radio,
    title: 'Telecomunicaciones',
    text: 'Montaje, reparación y mantenimiento de instalaciones eléctricas y de telecomunicaciones en vivienda y local.',
    points: ['Instalaciones de telecomunicación', 'Reparación y mantenimiento', 'Vivienda y locales'],
  },
  {
    icon: Zap,
    title: 'Montaje e instalación completa',
    text: 'Instalación y montaje de sistemas eléctricos desde cero, en obra nueva y en reformas.',
    points: ['Obra nueva y reformas', 'Viviendas y locales', 'Sistemas eléctricos completos'],
  },
]

function Servicios() {
  return (
    <section id="servicios" className="scroll-mt-24">
      <div className="mx-auto max-w-shell px-5 py-16 lg:px-8 lg:py-24">
        <Reveal>
          <h2 className="font-display text-4xl font-bold uppercase leading-none tracking-tight sm:text-5xl lg:text-6xl">
            Qué hacemos
          </h2>
          <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-amb-slate">
            Esto es lo que hace Montajes Eléctricos Ambrosio &amp; Company S.L. desde 2007: instalar, reparar y
            mantener instalaciones eléctricas — y montar el sonido e iluminación cuando hay un evento.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <Reveal className="md:col-span-2">
            <article className="group relative h-full min-h-[320px] overflow-hidden rounded-[24px] bg-amb-deep">
              <img
                src="/images/ambrosio/panel.jpg"
                alt="Interior de un cuadro eléctrico con cables y protecciones"
                className="absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-[1.03]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-amb-deep/85 via-amb-deep/20 to-transparent" />
              <div className="relative flex h-full flex-col justify-end p-6 text-white sm:p-8">
                <h3 className="font-display text-3xl font-bold uppercase leading-none sm:text-4xl">
                  Instalaciones eléctricas
                </h3>
                <p className="mt-2 max-w-[46ch] text-amb-paper/85">
                  Instalación, montaje y fabricación de sistemas eléctricos. Cableado, cuadro y protecciones,
                  mecanismos y puntos de luz: la instalación completa, hecha y probada.
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="group relative h-full min-h-[320px] overflow-hidden rounded-[24px] bg-amb-deep">
              <img
                src="/images/ambrosio/led.jpg"
                alt="Salón con iluminación LED cálida instalada en el techo"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-amb-deep/85 via-amb-deep/15 to-transparent" />
              <div className="relative flex h-full flex-col justify-end p-6 text-white sm:p-8">
                <h3 className="flex items-center gap-2 font-display text-3xl font-bold uppercase leading-none">
                  <Lightbulb size={26} className="text-amb-volt" aria-hidden />
                  Iluminación LED
                </h3>
                <p className="mt-2 text-amb-paper/85">
                  Tiras LED en cortineros y techos, iluminación interior y exterior con acabado limpio.
                </p>
              </div>
            </article>
          </Reveal>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {SERVICE_CARDS.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <article className="h-full rounded-[24px] border border-amb-line bg-white p-6">
                <span className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-amb-paper-2 text-amb-ink">
                  <s.icon size={24} aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold uppercase leading-tight">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-amb-slate">{s.text}</p>
                <ul className="mt-4 space-y-2 border-t border-amb-line pt-4">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-[15px] font-medium">
                      <Check size={17} className="mt-0.5 shrink-0 text-amb-volt-dark" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Eventos() {
  return (
    <section id="eventos" className="scroll-mt-24 bg-amb-deep text-amb-paper">
      <div className="mx-auto grid max-w-shell items-center gap-10 px-5 py-16 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-24">
        <div className="lg:col-span-6">
          <Reveal>
            <span className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-amb-volt">
              <Speaker size={24} aria-hidden />
            </span>
            <h2 className="mt-5 font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
              Sonido e iluminación para eventos
            </h2>
            <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-amb-paper/75">
              Alquiler y montaje de sonido e iluminación, y organización técnica de eventos. Conciertos,
              celebraciones y espectáculos: montamos, conectamos y lo dejamos funcionando.
            </p>
            <ul className="mt-6 space-y-3">
              {['Alquiler de sonido e iluminación', 'Montaje técnico en el recinto', 'Organización de eventos'].map((p) => (
                <li key={p} className="flex items-start gap-2.5 font-medium">
                  <Check size={19} className="mt-0.5 shrink-0 text-amb-volt" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-amb-volt px-6 py-3.5 font-bold text-amb-ink transition-transform duration-150 hover:-translate-y-px active:translate-y-0"
              >
                <Camera size={18} aria-hidden />
                Ver trabajos en Instagram
                <ArrowUpRight size={17} aria-hidden />
              </a>
              <a
                href={PHONE_TEL}
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/25 px-6 py-3 font-semibold text-white transition-colors hover:border-white/60"
              >
                <Phone size={17} aria-hidden />
                Pedir fecha
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="lg:col-span-6">
          <div className="overflow-hidden rounded-[24px]">
            <img
              src="/images/ambrosio/eventos.jpg"
              alt="Escenario con estructura de iluminación y focos en un concierto"
              className="aspect-[4/5] w-full object-cover sm:aspect-[16/10] lg:aspect-[4/3]"
              loading="lazy"
            />
          </div>
          <p className="mt-3 font-mono text-xs text-amb-paper/50">En Instagram: @ambroscompany</p>
        </Reveal>
      </div>
    </section>
  )
}

function Proceso() {
  const steps = [
    ['Cuéntanos qué necesitas', 'Llámanos o escríbenos por WhatsApp y cuéntanos qué pasa: una avería, una reforma, un evento con fecha.'],
    ['Lo vemos y lo presupuestamos', 'Visitamos la vivienda o el local, miramos la instalación y te decimos qué hay que hacer y cuánto cuesta, antes de empezar.'],
    ['Lo dejamos hecho y probado', 'Ejecutamos el trabajo, conectamos y comprobamos que todo funciona. Paga con tarjeta y guarda la factura.'],
  ]
  return (
    <section aria-labelledby="proceso-titulo" className="circuit-line">
      <div className="mx-auto max-w-shell px-5 py-16 lg:px-8 lg:py-24">
        <Reveal>
          <h2 id="proceso-titulo" className="font-display text-4xl font-bold uppercase leading-none tracking-tight sm:text-5xl lg:text-6xl">
            Así trabajamos
          </h2>
        </Reveal>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map(([title, text], i) => (
            <Reveal key={title} delay={i * 0.08}>
              <li className="h-full border-t-4 border-amb-volt pt-5">
                <span className="font-mono text-sm font-semibold text-amb-slate">0{i + 1}</span>
                <h3 className="mt-2 font-display text-3xl font-bold uppercase leading-tight">{title}</h3>
                <p className="mt-2 leading-relaxed text-amb-slate">{text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Opiniones() {
  return (
    <section id="opiniones" className="scroll-mt-24 bg-amb-paper-2/60">
      <div className="mx-auto max-w-shell px-5 py-16 lg:px-8 lg:py-24">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-4xl font-bold uppercase leading-none tracking-tight sm:text-5xl lg:text-6xl">
              Lo que dicen en Google
            </h2>
            <a
              href={MAPS_QUERY}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-amb-ink underline decoration-amb-volt decoration-[3px] underline-offset-4 hover:decoration-amb-volt-dark"
            >
              Ver la ficha en Google
              <ArrowUpRight size={17} aria-hidden />
            </a>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <Reveal>
            <div className="flex h-full flex-col rounded-[24px] bg-amb-ink p-7 text-white">
              <Stars />
              <p className="mt-4 font-display text-6xl font-bold leading-none">5,0</p>
              <p className="mt-2 text-amb-paper/70">de 5 en Google, con 2 reseñas. Las dos, de cinco estrellas.</p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <figure className="flex h-full flex-col rounded-[24px] border border-amb-line bg-white p-7">
              <Stars />
              <blockquote className="mt-4 text-lg leading-relaxed">
                «Buen profesional y mejor persona. Lo conozco muchos años y es totalmente recomendable.»
              </blockquote>
              <figcaption className="mt-auto pt-6">
                <span className="block font-display text-xl font-bold uppercase">Felix Gomez</span>
                <span className="mt-1 block text-sm text-amb-slate">Reseña de Google · Local Guide</span>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.16}>
            <figure className="flex h-full flex-col rounded-[24px] border border-amb-line bg-white p-7">
              <Stars />
              <blockquote className="mt-4 text-lg leading-relaxed">«Muy buen electricista»</blockquote>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label="Aspectos destacados de la reseña">
                {['Capacidad de respuesta', 'Puntualidad', 'Calidad'].map((t) => (
                  <li key={t} className="rounded-full bg-amb-paper-2 px-3 py-1 text-sm font-medium">
                    {t}
                  </li>
                ))}
              </ul>
              <figcaption className="mt-auto pt-6">
                <span className="block font-display text-xl font-bold uppercase">V Lliri</span>
                <span className="mt-1 block text-sm text-amb-slate">Reseña de Google</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

const TOWNS = ['Alfafar', 'Benetússer', 'Alcàsser', 'Sedaví', 'Catarroja', 'Silla', 'Torrent', 'Paiporta', 'Massanassa', 'Albal']

function Zona() {
  return (
    <section id="zona" className="scroll-mt-24">
      <div className="mx-auto grid max-w-shell gap-10 px-5 py-16 lg:grid-cols-12 lg:px-8 lg:py-24">
        <div className="lg:col-span-5">
          <Reveal>
            <h2 className="font-display text-4xl font-bold uppercase leading-none tracking-tight sm:text-5xl">
              Zona de trabajo
            </h2>
            <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-amb-slate">
              Estamos en Alfafar y trabajamos en Benetússer y los pueblos de alrededor, en l&apos;Horta Sud. Si no
              ves tu localidad, llámanos y lo miramos.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {TOWNS.map((t) => (
                <li key={t} className="rounded-full border border-amb-line bg-white px-4 py-1.5 font-medium">
                  {t}
                </li>
              ))}
            </ul>
            <address className="mt-8 flex items-start gap-3 not-italic">
              <MapPin size={22} className="mt-1 shrink-0 text-amb-volt-dark" aria-hidden />
              <span>
                <strong className="block">C/ del Mestre Serrano, 9 (Bajo)</strong>
                <span className="text-amb-slate">46910 Alfafar · Valencia</span>
              </span>
            </address>
            <a
              href={DIRECTIONS}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-amb-ink px-6 py-3.5 font-bold text-white transition-transform duration-150 hover:-translate-y-px active:translate-y-0"
            >
              <MapPin size={18} aria-hidden />
              Cómo llegar
            </a>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="h-full min-h-[340px] overflow-hidden rounded-[24px] border border-amb-line bg-amb-paper-2">
            <iframe
              title="Mapa: Ambrosio Company S.L., C/ del Mestre Serrano 9, Alfafar"
              src="https://maps.google.com/maps?q=C%2F%20del%20Mestre%20Serrano%2C%209%2C%2046910%20Alfafar%2C%20Valencia&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="h-full min-h-[340px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Contacto() {
  const [form, setForm] = useState({ nombre: '', telefono: '', servicio: 'Instalación eléctrica', mensaje: '' })
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const onSubmit = (e) => {
    e.preventDefault()
    const lines = [
      `Hola Ambrosio Company, soy ${form.nombre || '…'}.`,
      form.telefono ? `Mi teléfono: ${form.telefono}.` : null,
      `Necesito: ${form.servicio}.`,
      form.mensaje ? form.mensaje : null,
    ].filter(Boolean)
    const text = encodeURIComponent(lines.join('\n'))
    window.open(`https://wa.me/${WHATSAPP}?text=${text}`, '_blank', 'noopener')
  }

  const inputCls =
    'w-full rounded-xl border border-amb-line bg-white px-4 py-3 text-base text-amb-ink placeholder:text-amb-slate/70'

  return (
    <section id="contacto" className="scroll-mt-24 border-t border-amb-line bg-white">
      <div className="mx-auto grid max-w-shell gap-12 px-5 py-16 lg:grid-cols-12 lg:px-8 lg:py-24">
        <div className="lg:col-span-5">
          <Reveal>
            <h2 className="font-display text-4xl font-bold uppercase leading-none tracking-tight sm:text-5xl lg:text-6xl">
              Cuéntanos qué necesitas
            </h2>
            <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-amb-slate">
              Lo más rápido es llamar. Si prefieres escribir, rellena el formulario y se abre WhatsApp con tu
              mensaje ya escrito.
            </p>

            <dl className="mt-9 space-y-6">
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-amb-paper-2">
                  <Phone size={22} aria-hidden />
                </span>
                <div>
                  <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-amb-slate">Teléfono</dt>
                  <dd>
                    <a href={PHONE_TEL} className="font-mono text-xl font-semibold hover:underline">
                      {PHONE_DISPLAY}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-amb-paper-2">
                  <Clock size={22} aria-hidden />
                </span>
                <div>
                  <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-amb-slate">Horario</dt>
                  <dd>
                    Lunes a viernes · 08:00–14:00 y 15:00–18:00
                    <span className="block text-amb-slate">Sábados y festivos, consultar por teléfono.</span>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-amb-paper-2">
                  <CreditCard size={22} aria-hidden />
                </span>
                <div>
                  <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-amb-slate">Pago</dt>
                  <dd>Aceptamos pago con tarjeta.</dd>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-amb-paper-2">
                  <Camera size={22} aria-hidden />
                </span>
                <div>
                  <dt className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-amb-slate">Instagram</dt>
                  <dd>
                    <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="font-medium underline-offset-4 hover:underline">
                      @ambroscompany
                    </a>
                    <span className="block text-amb-slate">Trabajos y eventos recientes.</span>
                  </dd>
                </div>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          <form onSubmit={onSubmit} className="rounded-[24px] border border-amb-line bg-amb-paper p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="f-nombre" className="mb-2 block font-medium">
                  Tu nombre *
                </label>
                <input id="f-nombre" required value={form.nombre} onChange={set('nombre')} placeholder="Nombre" className={inputCls} autoComplete="name" />
              </div>
              <div>
                <label htmlFor="f-telefono" className="mb-2 block font-medium">
                  Tu teléfono
                </label>
                <input id="f-telefono" type="tel" value={form.telefono} onChange={set('telefono')} placeholder="6xx xxx xxx" className={inputCls} autoComplete="tel" />
                <p className="mt-1.5 text-sm text-amb-slate">Para devolverte la llamada si no podemos hablar ahora.</p>
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="f-servicio" className="mb-2 block font-medium">
                ¿Qué necesitas? *
              </label>
              <select id="f-servicio" required value={form.servicio} onChange={set('servicio')} className={inputCls}>
                {[
                  'Instalación eléctrica',
                  'Reparación o mantenimiento',
                  'Cuadro eléctrico o protecciones',
                  'Iluminación LED',
                  'Telecomunicaciones',
                  'Sonido e iluminación para un evento',
                  'Otra cosa',
                ].map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5">
              <label htmlFor="f-mensaje" className="mb-2 block font-medium">
                Cuéntanoslo *
              </label>
              <textarea
                id="f-mensaje"
                required
                rows={4}
                value={form.mensaje}
                onChange={set('mensaje')}
                placeholder="Dónde es, qué ha pasado o qué quieres montar, y cuándo lo necesitas."
                className={inputCls}
              />
            </div>

            <button
              type="submit"
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-amb-volt px-6 py-4 text-base font-bold text-amb-ink shadow-[0_10px_24px_rgba(242,183,5,0.35)] transition-transform duration-150 hover:-translate-y-px active:translate-y-0 sm:w-auto"
            >
              <MessageCircle size={19} aria-hidden />
              Enviar por WhatsApp
            </button>
            <p className="mt-3 text-sm text-amb-slate">
              Al enviar se abre WhatsApp con el mensaje listo para {PHONE_DISPLAY}. Sin registro ni formularios eternos.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-amb-deep text-amb-paper">
      <div className="mx-auto max-w-shell px-5 pb-10 pt-14 lg:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo dark />
            <p className="mt-5 max-w-[46ch] leading-relaxed text-amb-paper/70">
              Montajes Eléctricos Ambrosio &amp; Company S.L. es una empresa valenciana fundada el 2 de febrero de
              2007. Instalación, reparación y mantenimiento eléctricos, telecomunicaciones y montaje de sonido e
              iluminación para eventos.
            </p>
          </div>
          <nav className="lg:col-span-3" aria-label="Enlaces del pie de página">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-amb-paper/50">En esta página</h3>
            <ul className="mt-4 space-y-2.5">
              {NAV.map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="text-amb-paper/80 hover:text-white">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="lg:col-span-4">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-amb-paper/50">Contacto</h3>
            <address className="mt-4 space-y-2.5 not-italic text-amb-paper/80">
              <p>
                <a href={PHONE_TEL} className="font-mono font-semibold text-white hover:underline">
                  {PHONE_DISPLAY}
                </a>
              </p>
              <p>
                Local: C/ del Mestre Serrano, 9 (Bajo), 46910 Alfafar (Valencia)
              </p>
              <p>
                <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-white">
                  <Camera size={16} aria-hidden /> @ambroscompany
                </a>
              </p>
            </address>
          </div>
        </div>
        <div className="flex flex-col gap-2 pt-6 text-sm text-amb-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Montajes Eléctricos Ambrosio &amp; Company S.L. · CIF B97855258 · Domicilio
            social: C/ Literato Azorín, 1 (Bajo), 46910 Benetússer (Valencia)
          </p>
          <p>Imágenes ilustrativas generadas con IA.</p>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Servicios />
        <Eventos />
        <Proceso />
        <Opiniones />
        <Zona />
        <Contacto />
      </main>
      <Footer />
    </>
  )
}
