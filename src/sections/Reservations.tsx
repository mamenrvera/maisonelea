import { useState } from "react"
import { restaurant } from "../data/restaurant.config"
import { Container } from "../components/ui/Container"
import { TextReveal } from "../animations/TextReveal"
import { FadeIn } from "../animations/FadeIn"
import { Button } from "../components/ui/Button"

export function Reservations() {
  const r = restaurant.reservations
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="reservas" className="relative bg-ivory py-24 sm:py-32 lg:py-40">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <FadeIn>
              <p className="eyebrow text-stone-dark">{r.eyebrow}</p>
            </FadeIn>
            <div className="mt-6">
              <TextReveal as="h2" className="display-md text-ink" delay={0.1}>
                {r.title}
              </TextReveal>
            </div>
            <FadeIn delay={0.3}>
              <p className="mt-6 text-base font-light leading-relaxed text-ink/80 sm:text-lg">
                {r.body}
              </p>
            </FadeIn>
            <FadeIn delay={0.4} className="mt-8 space-y-2">
              <p className="text-sm font-light text-ink/80">
                <span className="eyebrow mr-3 text-stone-dark">Tel</span>
                {r.phone}
              </p>
              <p className="text-sm font-light text-ink/80">
                <span className="eyebrow mr-3 text-stone-dark">Email</span>
                {r.email}
              </p>
            </FadeIn>
            <FadeIn delay={0.5} className="mt-8">
              <p className="text-xs font-light italic text-stone-dark">{r.note}</p>
            </FadeIn>
          </div>

          <div className="lg:col-span-7">
            <FadeIn delay={0.2} className="bg-warm-white p-8 sm:p-10 border border-ink/10">
              {submitted ? (
                <div className="flex h-full min-h-[360px] flex-col items-center justify-center text-center">
                  <p className="eyebrow text-stone-dark">Solicitud enviada</p>
                  <p className="mt-4 font-serif text-3xl font-light text-ink">
                    Gracias por tu reserva.
                  </p>
                  <p className="mt-4 max-w-md text-sm font-light text-ink/70">
                    Nuestro equipo confirmará tu mesa por correo o teléfono en las próximas horas.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="eyebrow mt-8 border border-ink/30 px-5 py-3 text-ink transition-all hover:border-ink hover:bg-ink hover:text-warm-white"
                  >
                    Nueva reserva
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <label className="block">
                      <span className="eyebrow text-stone-dark">Nombre</span>
                      <input
                        required
                        type="text"
                        className="mt-2 w-full border-b border-ink/20 bg-transparent py-2 text-base font-light text-ink focus:border-ink focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="eyebrow text-stone-dark">Teléfono</span>
                      <input
                        required
                        type="tel"
                        className="mt-2 w-full border-b border-ink/20 bg-transparent py-2 text-base font-light text-ink focus:border-ink focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="eyebrow text-stone-dark">Correo electrónico</span>
                    <input
                      required
                      type="email"
                      className="mt-2 w-full border-b border-ink/20 bg-transparent py-2 text-base font-light text-ink focus:border-ink focus:outline-none"
                    />
                  </label>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                    <label className="block">
                      <span className="eyebrow text-stone-dark">Fecha</span>
                      <input
                        required
                        type="date"
                        className="mt-2 w-full border-b border-ink/20 bg-transparent py-2 text-base font-light text-ink focus:border-ink focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="eyebrow text-stone-dark">Hora</span>
                      <select
                        required
                        className="mt-2 w-full border-b border-ink/20 bg-transparent py-2 text-base font-light text-ink focus:border-ink focus:outline-none"
                      >
                        <option value="">—</option>
                        <option>13:30</option>
                        <option>14:00</option>
                        <option>14:30</option>
                        <option>20:30</option>
                        <option>21:00</option>
                        <option>21:30</option>
                      </select>
                    </label>
                    <label className="block">
                      <span className="eyebrow text-stone-dark">Personas</span>
                      <select
                        required
                        className="mt-2 w-full border-b border-ink/20 bg-transparent py-2 text-base font-light text-ink focus:border-ink focus:outline-none"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label className="block">
                    <span className="eyebrow text-stone-dark">Notas</span>
                    <textarea
                      rows={3}
                      className="mt-2 w-full resize-none border-b border-ink/20 bg-transparent py-2 text-base font-light text-ink focus:border-ink focus:outline-none"
                    />
                  </label>

                  <div className="pt-4">
                    <Button type="submit" variant="primary" size="md">
                      Solicitar reserva
                    </Button>
                  </div>
                </form>
              )}
            </FadeIn>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Reservations