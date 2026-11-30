// ============================================================
// MENU DATA — structured, easy to edit
// ============================================================

export interface MenuItem {
  name: string
  description: string
  price: string
  tags?: string[]
}

export interface MenuCategory {
  id: string
  title: string
  subtitle?: string
  items: MenuItem[]
}

export const menu: MenuCategory[] = [
  {
    id: "entrantes",
    title: "Entrantes",
    subtitle: "Para empezar, con calma",
    items: [
      {
        name: "Tartar de atún rojo",
        description: "Aguacate, soja suave y crujiente de arroz.",
        price: "18 €",
        tags: ["firma"],
      },
      {
        name: "Carpaccio de vaca madurada",
        description: "Parmesano, rúcula y aceite de trufa.",
        price: "16 €",
      },
      {
        name: "Crema de calabaza asada",
        description: "Jengibre, pipas tostadas y aceite de calabaza.",
        price: "12 €",
        tags: ["vegetariano"],
      },
    ],
  },
  {
    id: "principales",
    title: "Principales",
    subtitle: "Fuego, tiempo y producto",
    items: [
      {
        name: "Lomo de bacalao confitado",
        description: "Pil-pil suave, patata violeta y ajo negro.",
        price: "26 €",
        tags: ["firma"],
      },
      {
        name: "Carrillera de ternera",
        description: "Vino tinto, puré de raíces y setas salteadas.",
        price: "29 €",
      },
      {
        name: "Risotto de setas de temporada",
        description: "Parmesano 24 meses y aceite de boletus.",
        price: "22 €",
        tags: ["vegetariano"],
      },
    ],
  },
  {
    id: "postres",
    title: "Postres",
    subtitle: "El cierre dulce",
    items: [
      {
        name: "Tarta de queso cremosa",
        description: "Frutos rojos macerados y crumble de almendra.",
        price: "10 €",
      },
      {
        name: "Chocolate 70% y naranja",
        description: "Ganache, gel de naranja y sal marina.",
        price: "11 €",
      },
    ],
  },
]

export default menu