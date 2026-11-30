// ============================================================
// RESTAURANT CONFIG — MAISON ÉLÉA
// Centralized restaurant data. Edit this file to rebrand.
// ============================================================

export interface NavItem {
  label: string
  href: string
}

export interface SocialLink {
  label: string
  href: string
}

export interface SpecialtyItem {
  name: string
  description: string
  image: string
  imageAlt: string
}

export interface GalleryImage {
  src: string
  alt: string
  span?: "wide" | "tall" | "square"
}

export interface EventItem {
  title: string
  date: string
  time: string
  description: string
  tag: string
  image: string
  imageAlt: string
}

export interface RestaurantConfig {
  name: string
  tagline: string
  shortName: string
  locale: string
  description: string

  hero: {
    eyebrow: string
    title: string
    subtitle: string
    primaryCta: { label: string; href: string }
    secondaryCta: { label: string; href: string }
    image: string
    imageAlt: string
  }

  intro: {
    eyebrow: string
    title: string
    body: string[]
    image: string
    imageAlt: string
    caption: string
  }

  philosophy: {
    eyebrow: string
    title: string
    body: string[]
    image: string
    imageAlt: string
    pillars: { title: string; text: string }[]
  }

  history: {
    eyebrow: string
    title: string
    body: string[]
    image: string
    imageAlt: string
    founded: string
    milestone: string
  }

  specialties: {
    eyebrow: string
    title: string
    subtitle: string
    items: SpecialtyItem[]
  }

  gallery: {
    eyebrow: string
    title: string
    images: GalleryImage[]
  }

  events: {
    eyebrow: string
    title: string
    subtitle: string
    items: EventItem[]
  }

  reservations: {
    eyebrow: string
    title: string
    body: string
    note: string
    phone: string
    email: string
  }

  contact: {
    phone: string
    email: string
    address: string
    city: string
    postalCode: string
    country: string
    mapQuery: string
  }

  hours: { day: string; time: string }[]

  social: SocialLink[]

  nav: NavItem[]

  footer: {
    note: string
    copyright: string
  }
}

export const restaurant: RestaurantConfig = {
  name: "MAISON ÉLÉA",
  shortName: "ÉLÉA",
  tagline: "Cocina de autor · Producto de temporada",
  locale: "es-ES",
  description:
    "Restaurante de autor en el corazón de la ciudad. Cocina contemporánea guiada por el producto de temporada, el respeto por el territorio y una mirada editorial sobre la gastronomía.",

  hero: {
    eyebrow: "Restaurante de autor · Est. 2019",
    title: "MAISON\nÉLÉA",
    subtitle:
      "Una mesa donde el producto habla. Cocina contemporánea, raíces mediterráneas y una experiencia que se recuerda.",
    primaryCta: { label: "Descubrir la carta", href: "#carta" },
    secondaryCta: { label: "Reservar mesa", href: "#reservas" },
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2000&q=80",
    imageAlt: "Plato signature de MAISON ÉLÉA, composición editorial",
  },

  intro: {
    eyebrow: "Bienvenidos",
    title: "Una cocina que escucha al tiempo y al territorio.",
    body: [
      "MAISON ÉLÉA nace de una idea sencilla: cocinar con lo que la tierra ofrece en cada momento del año, tratando cada ingrediente con la paciencia que merece.",
      "Entre fogones y sala, nuestro equipo trabaja como un pequeño taller: recetas que evolucionan, menús que cambian con las estaciones y una obsesión silenciosa por el detalle.",
      "Aquí no hay prisa. Hay fuego lento, vino bien elegido y mesas que invitan a quedarse.",
    ],
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Interior del restaurante MAISON ÉLÉA, luz cálida y mesas vestidas",
    caption: "Sala principal · Luz natural de tarde",
  },

  philosophy: {
    eyebrow: "Nuestra filosofía",
    title: "Cocinar es una forma de escuchar.",
    body: [
      "Creemos en el producto como punto de partida y en el tiempo como ingrediente. Cada plato es el resultado de una conversación entre el campo, el mar y el fuego.",
      "Trabajamos con productores cercanos, respetamos la estacionalidad y dejamos que cada ingrediente hable con su propia voz.",
    ],
    image:
      "https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Manos preparando ingredientes frescos de temporada",
    pillars: [
      { title: "Producto", text: "Seleccionamos lo mejor de cada temporada, directamente del productor." },
      { title: "Tiempo", text: "Fuegos lentos, fermentaciones y reposos que transforman el sabor." },
      { title: "Territorio", text: "Raíces mediterráneas, mirada contemporánea." },
      { title: "Detalle", text: "Cada gesto en sala y cocina suma a la experiencia." },
    ],
  },

  history: {
    eyebrow: "Historia",
    title: "De un pequeño fogón a una casa con nombre.",
    body: [
      "MAISON ÉLÉA abrió sus puertas en 2019 en un local de apenas doce mesas. Lo que empezó como un proyecto familiar se convirtió en un espacio de encuentro entre cocina y sala.",
      "Con los años hemos crecido sin perder la esencia: un equipo pequeño, una carta corta y el compromiso de cocinar como si cada servicio fuera el primero.",
    ],
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Vista del restaurante MAISON ÉLÉA al atardecer",
    founded: "2019",
    milestone: "12 mesas · 1 estrella en guía local",
  },

  specialties: {
    eyebrow: "Especialidades",
    title: "Los platos que nos definen.",
    subtitle: "Una selección de nuestras creaciones más representativas.",
    items: [
      {
        name: "Tartar de atún rojo",
        description: "Aguacate, soja suave y crujiente de arroz. Un clásico de la casa.",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Tartar de atún rojo",
      },
      {
        name: "Lomo de bacalao confitado",
        description: "Pil-pil suave, patata violeta y ajo negro.",
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Lomo de bacalao confitado",
      },
      {
        name: "Carrillera de ternera",
        description: "Vino tinto, puré de raíces y setas salteadas.",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
        imageAlt: "Carrillera de ternera",
      },
    ],
  },

  gallery: {
    eyebrow: "Galería",
    title: "Momentos de mesa y cocina.",
    images: [
      { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80", alt: "Plato signature", span: "wide" },
      { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80", alt: "Sala principal", span: "tall" },
      { src: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&w=900&q=80", alt: "Producto fresco", span: "square" },
      { src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80", alt: "Restaurante al atardecer", span: "wide" },
      { src: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=80", alt: "Bacalao confitado", span: "square" },
      { src: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80", alt: "Carrillera", span: "tall" },
    ],
  },

  events: {
    eyebrow: "Eventos",
    title: "Noches que se quedan en la memoria.",
    subtitle: "Música en vivo, catas y cenas especiales algunos viernes y sábados. Plazas limitadas.",
    items: [
      {
        title: "Noche de jazz y cena",
        date: "Viernes, 12 de diciembre",
        time: "21:00",
        description: "Trío de jazz en directo acompañando un menú degustación de temporada. Aforo reducido.",
        tag: "Música en vivo",
        image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Trío de jazz en directo",
      },
      {
        title: "Cata de vinos del territorio",
        date: "Viernes, 19 de diciembre",
        time: "20:30",
        description: "Selección de vinos de pequeños productores con maridaje y explicación guiada.",
        tag: "Cata",
        image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Copa de vino tinto",
      },
      {
        title: "Cena flamenca",
        date: "Sábado, 27 de diciembre",
        time: "21:30",
        description: "Guitarra y cante en directo con menú especial de fiestas. Noche íntima.",
        tag: "Música en vivo",
        image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1200&q=80",
        imageAlt: "Guitarra flamenca",
      },
    ],
  },

  reservations: {
    eyebrow: "Reservas",
    title: "Reserva tu mesa.",
    body:
      "Completa el formulario y nuestro equipo confirmará tu reserva por correo electrónico o teléfono. Para grupos de más de 8 personas, contacta directamente.",
    note: "Las reservas se mantienen 15 minutos. A partir de esa hora, la mesa podrá ser reasignada.",
    phone: "+34 912 345 678",
    email: "reservas@maisonelea.demo",
  },

  contact: {
    phone: "+34 912 345 678",
    email: "reservas@maisonelea.demo",
    address: "Calle del Almendro, 14",
    city: "Madrid",
    postalCode: "28005",
    country: "España",
    mapQuery: "Calle del Almendro 14, 28005 Madrid, España",
  },

  hours: [
    { day: "Lunes", time: "Cerrado" },
    { day: "Martes", time: "13:30 — 16:00 · 20:30 — 23:30" },
    { day: "Miércoles", time: "13:30 — 16:00 · 20:30 — 23:30" },
    { day: "Jueves", time: "13:30 — 16:00 · 20:30 — 23:30" },
    { day: "Viernes", time: "13:30 — 16:00 · 20:30 — 00:00" },
    { day: "Sábado", time: "13:30 — 16:30 · 20:30 — 00:00" },
    { day: "Domingo", time: "13:30 — 16:30" },
  ],

  social: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Facebook", href: "https://facebook.com" },
  ],

  nav: [
    { label: "Filosofía", href: "#filosofia" },
    { label: "Historia", href: "#historia" },
    { label: "Especialidades", href: "#especialidades" },
    { label: "Carta", href: "#carta" },
    { label: "Galería", href: "#galeria" },
    { label: "Eventos", href: "#eventos" },
    { label: "Reservas", href: "#reservas" },
    { label: "Contacto", href: "#contacto" },
  ],

  footer: {
    note: "Datos de demostración. Restaurante ficticio para plantilla comercial.",
    copyright: "© 2026 MAISON ÉLÉA. Plantilla demo.",
  },
}

export default restaurant