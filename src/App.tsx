import { Preloader } from "./components/layout/Preloader"
import { Navbar } from "./components/layout/Navbar"
import { Hero } from "./sections/Hero"
import { Intro } from "./sections/Intro"
import { Philosophy } from "./sections/Philosophy"
import { History } from "./sections/History"
import { Specialties } from "./sections/Specialties"
import { Menu } from "./sections/Menu"
import { Gallery } from "./sections/Gallery"
import { Events } from "./sections/Events"
import { Reservations } from "./sections/Reservations"
import { Contact } from "./sections/Contact"
import { restaurant } from "./data/restaurant.config"

export default function App() {
  return (
    <div className="min-h-screen bg-warm-white text-ink">
      <Preloader onDone={() => {}} />
      <div>
        <Navbar />
        <main>
          <Hero />
          <Intro />
          <Philosophy />
          <History />
          <Specialties />
          <Menu />
          <Gallery />
          <Events />
          <Reservations />
          <Contact />
        </main>

        <footer className="border-t border-ink/10 bg-warm-white py-12">
          <div className="mx-auto flex max-w-[1480px] flex-col items-center justify-between gap-4 px-5 text-xs text-stone-dark sm:flex-row sm:px-8 lg:px-12 xl:px-16">
            <span className="font-serif text-lg tracking-[0.18em] text-ink">ÉLÉA</span>
            <span>{restaurant.footer.copyright}</span>
            <span className="max-w-md text-center sm:text-right">{restaurant.footer.note}</span>
          </div>
        </footer>
      </div>
    </div>
  )
}