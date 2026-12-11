export type Brand = {
  slug: string
  name: string
  models: { slug: string; name: string; from: number; to: number }[]
}

export type Category = { slug: string; name: string; image: string }

export type Compatibility = { brand: string; model: string; from: number; to: number }

export type Availability = 'stock' | 'pedido' | 'importar'

export type Product = {
  slug: string
  code: string
  name: string
  category: string
  description: string
  availability: Availability
  compat: Compatibility[]
}

export const brands: Brand[] = [
  {
    slug: 'chery',
    name: 'Chery',
    models: [
      { slug: 'tiggo-2', name: 'Tiggo 2', from: 2017, to: 2024 },
      { slug: 'tiggo-3', name: 'Tiggo 3', from: 2014, to: 2020 },
      { slug: 'tiggo-4', name: 'Tiggo 4', from: 2019, to: 2026 },
      { slug: 'qq', name: 'QQ', from: 2012, to: 2019 },
      { slug: 'arrizo-5', name: 'Arrizo 5', from: 2017, to: 2023 },
    ],
  },
  {
    slug: 'geely',
    name: 'Geely',
    models: [
      { slug: 'emgrand-7', name: 'Emgrand 7', from: 2014, to: 2020 },
      { slug: 'coolray', name: 'Coolray', from: 2020, to: 2026 },
      { slug: 'gx3', name: 'GX3', from: 2018, to: 2023 },
    ],
  },
  {
    slug: 'jac',
    name: 'JAC',
    models: [
      { slug: 's2', name: 'S2', from: 2016, to: 2022 },
      { slug: 's3', name: 'S3', from: 2015, to: 2022 },
      { slug: 'js4', name: 'JS4', from: 2022, to: 2026 },
    ],
  },
  {
    slug: 'baic',
    name: 'BAIC',
    models: [
      { slug: 'x25', name: 'X25', from: 2017, to: 2023 },
      { slug: 'x35', name: 'X35', from: 2019, to: 2025 },
      { slug: 'x55', name: 'X55', from: 2021, to: 2026 },
    ],
  },
  {
    slug: 'haval',
    name: 'Haval',
    models: [
      { slug: 'h2', name: 'H2', from: 2017, to: 2021 },
      { slug: 'h6', name: 'H6', from: 2018, to: 2026 },
      { slug: 'jolion', name: 'Jolion', from: 2021, to: 2026 },
    ],
  },
  {
    slug: 'great-wall',
    name: 'Great Wall',
    models: [
      { slug: 'wingle-5', name: 'Wingle 5', from: 2012, to: 2020 },
      { slug: 'wingle-7', name: 'Wingle 7', from: 2018, to: 2023 },
      { slug: 'poer', name: 'Poer', from: 2021, to: 2026 },
    ],
  },
  {
    slug: 'dfsk',
    name: 'DFSK',
    models: [
      { slug: 'glory-500', name: 'Glory 500', from: 2021, to: 2026 },
      { slug: 'glory-580', name: 'Glory 580', from: 2018, to: 2025 },
    ],
  },
  {
    slug: 'lifan',
    name: 'Lifan',
    models: [
      { slug: 'x60', name: 'X60', from: 2012, to: 2019 },
      { slug: '320', name: '320', from: 2010, to: 2016 },
    ],
  },
]

export const categories: Category[] = [
  { slug: 'frenos', name: 'Frenos', image: '/images/frenos.png' },
  { slug: 'filtros', name: 'Filtros', image: '/images/filtros.png' },
  { slug: 'suspension', name: 'Suspensión', image: '/images/suspension.png' },
  { slug: 'iluminacion', name: 'Iluminación', image: '/images/iluminacion.png' },
  { slug: 'motor', name: 'Motor y distribución', image: '/images/motor.png' },
  { slug: 'embrague', name: 'Embrague', image: '/images/embrague.png' },
  { slug: 'carroceria', name: 'Carrocería', image: '/images/carroceria.png' },
]

export const products: Product[] = [
  {
    slug: 'pastillas-freno-delanteras-chery-tiggo-2',
    code: 'LP-FR-1021',
    name: 'Pastillas de freno delanteras',
    category: 'frenos',
    description:
      'Juego de 4 pastillas cerámicas para eje delantero. Bajo nivel de ruido y polvo, incluye sensor de desgaste.',
    availability: 'stock',
    compat: [
      { brand: 'chery', model: 'tiggo-2', from: 2017, to: 2024 },
      { brand: 'chery', model: 'arrizo-5', from: 2017, to: 2023 },
    ],
  },
  {
    slug: 'disco-freno-delantero-geely-emgrand-7',
    code: 'LP-FR-2040',
    name: 'Disco de freno delantero ventilado',
    category: 'frenos',
    description: 'Disco ventilado de 280 mm. Se vende por unidad; se recomienda cambiar ambos lados.',
    availability: 'stock',
    compat: [
      { brand: 'geely', model: 'emgrand-7', from: 2014, to: 2020 },
      { brand: 'geely', model: 'gx3', from: 2018, to: 2023 },
    ],
  },
  {
    slug: 'pastillas-freno-haval-h6',
    code: 'LP-FR-3112',
    name: 'Pastillas de freno traseras',
    category: 'frenos',
    description: 'Juego de pastillas traseras semimetálicas con placas antirruido.',
    availability: 'pedido',
    compat: [
      { brand: 'haval', model: 'h6', from: 2018, to: 2026 },
      { brand: 'haval', model: 'jolion', from: 2021, to: 2026 },
    ],
  },
  {
    slug: 'filtro-aceite-chery-tiggo',
    code: 'LP-FL-0105',
    name: 'Filtro de aceite',
    category: 'filtros',
    description: 'Filtro de aceite roscado para motores 1.5 y 1.6. Cambio recomendado cada 10.000 km.',
    availability: 'stock',
    compat: [
      { brand: 'chery', model: 'tiggo-2', from: 2017, to: 2024 },
      { brand: 'chery', model: 'tiggo-3', from: 2014, to: 2020 },
      { brand: 'chery', model: 'tiggo-4', from: 2019, to: 2026 },
      { brand: 'chery', model: 'qq', from: 2012, to: 2019 },
    ],
  },
  {
    slug: 'filtro-aire-jac-s2',
    code: 'LP-FL-0230',
    name: 'Filtro de aire de motor',
    category: 'filtros',
    description: 'Elemento filtrante de papel plisado de alta retención.',
    availability: 'stock',
    compat: [
      { brand: 'jac', model: 's2', from: 2016, to: 2022 },
      { brand: 'jac', model: 's3', from: 2015, to: 2022 },
    ],
  },
  {
    slug: 'filtro-habitaculo-baic-x25',
    code: 'LP-FL-0311',
    name: 'Filtro de habitáculo (polen)',
    category: 'filtros',
    description: 'Filtro de aire acondicionado con carbón activado.',
    availability: 'pedido',
    compat: [
      { brand: 'baic', model: 'x25', from: 2017, to: 2023 },
      { brand: 'baic', model: 'x35', from: 2019, to: 2025 },
    ],
  },
  {
    slug: 'amortiguador-delantero-chery-tiggo-3',
    code: 'LP-SU-1400',
    name: 'Amortiguador delantero',
    category: 'suspension',
    description: 'Amortiguador hidráulico a gas. Se vende por unidad, lado izquierdo o derecho.',
    availability: 'stock',
    compat: [{ brand: 'chery', model: 'tiggo-3', from: 2014, to: 2020 }],
  },
  {
    slug: 'parrilla-suspension-great-wall-wingle',
    code: 'LP-SU-1552',
    name: 'Parrilla de suspensión inferior',
    category: 'suspension',
    description: 'Brazo de control inferior con buje y rótula incluidos.',
    availability: 'importar',
    compat: [
      { brand: 'great-wall', model: 'wingle-5', from: 2012, to: 2020 },
      { brand: 'great-wall', model: 'wingle-7', from: 2018, to: 2023 },
    ],
  },
  {
    slug: 'optica-delantera-geely-coolray',
    code: 'LP-IL-2201',
    name: 'Óptica delantera completa',
    category: 'iluminacion',
    description: 'Conjunto óptico con luz diurna LED. Indicar lado al pedir cotización.',
    availability: 'pedido',
    compat: [{ brand: 'geely', model: 'coolray', from: 2020, to: 2026 }],
  },
  {
    slug: 'faro-trasero-chery-tiggo-2',
    code: 'LP-IL-2310',
    name: 'Faro trasero',
    category: 'iluminacion',
    description: 'Faro trasero exterior con portalámparas.',
    availability: 'stock',
    compat: [{ brand: 'chery', model: 'tiggo-2', from: 2017, to: 2024 }],
  },
  {
    slug: 'kit-distribucion-lifan-x60',
    code: 'LP-MO-3005',
    name: 'Kit de distribución',
    category: 'motor',
    description: 'Correa, tensor y rodillo. Para motor 1.8 nafta.',
    availability: 'stock',
    compat: [
      { brand: 'lifan', model: 'x60', from: 2012, to: 2019 },
      { brand: 'lifan', model: '320', from: 2010, to: 2016 },
    ],
  },
  {
    slug: 'bomba-agua-jac-s3',
    code: 'LP-MO-3120',
    name: 'Bomba de agua',
    category: 'motor',
    description: 'Bomba de agua con junta incluida.',
    availability: 'pedido',
    compat: [
      { brand: 'jac', model: 's3', from: 2015, to: 2022 },
      { brand: 'jac', model: 'js4', from: 2022, to: 2026 },
    ],
  },
  {
    slug: 'kit-embrague-dfsk-glory-580',
    code: 'LP-EM-4010',
    name: 'Kit de embrague',
    category: 'embrague',
    description: 'Placa, disco y crapodina. Caja manual de 5 y 6 velocidades.',
    availability: 'stock',
    compat: [
      { brand: 'dfsk', model: 'glory-580', from: 2018, to: 2025 },
      { brand: 'dfsk', model: 'glory-500', from: 2021, to: 2026 },
    ],
  },
  {
    slug: 'kit-embrague-baic-x35',
    code: 'LP-EM-4044',
    name: 'Kit de embrague',
    category: 'embrague',
    description: 'Kit completo de embrague con crapodina hidráulica.',
    availability: 'importar',
    compat: [{ brand: 'baic', model: 'x35', from: 2019, to: 2025 }],
  },
  {
    slug: 'espejo-retrovisor-haval-h2',
    code: 'LP-CA-5021',
    name: 'Espejo retrovisor exterior',
    category: 'carroceria',
    description: 'Espejo eléctrico con luz de giro. Indicar lado al cotizar.',
    availability: 'pedido',
    compat: [{ brand: 'haval', model: 'h2', from: 2017, to: 2021 }],
  },
  {
    slug: 'parrilla-frontal-chery-tiggo-4',
    code: 'LP-CA-5130',
    name: 'Parrilla frontal',
    category: 'carroceria',
    description: 'Parrilla de radiador, terminación negro piano.',
    availability: 'importar',
    compat: [{ brand: 'chery', model: 'tiggo-4', from: 2019, to: 2026 }],
  },
]

export const availabilityLabel: Record<Availability, string> = {
  stock: 'En stock',
  pedido: 'A pedido',
  importar: 'Por importar',
}

export function getBrand(slug?: string) {
  return brands.find((b) => b.slug === slug)
}

export function getModel(brandSlug?: string, modelSlug?: string) {
  return getBrand(brandSlug)?.models.find((m) => m.slug === modelSlug)
}

export function getCategory(slug?: string) {
  return categories.find((c) => c.slug === slug)
}

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug)
}

export function productImage(product: Product) {
  return getCategory(product.category)?.image ?? '/images/hero.png'
}

export function compatLabel(c: Compatibility) {
  const brand = getBrand(c.brand)
  const model = getModel(c.brand, c.model)
  return `${brand?.name ?? c.brand} ${model?.name ?? c.model} (${c.from}–${c.to})`
}

function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

export type CatalogFilters = {
  marca?: string
  modelo?: string
  anio?: number
  categoria?: string
  q?: string
}

export function filterProducts(filters: CatalogFilters) {
  const query = filters.q ? normalize(filters.q.trim()) : ''
  return products.filter((p) => {
    if (filters.categoria && p.category !== filters.categoria) return false
    if (filters.marca || filters.modelo || filters.anio) {
      const fits = p.compat.some(
        (c) =>
          (!filters.marca || c.brand === filters.marca) &&
          (!filters.modelo || c.model === filters.modelo) &&
          (!filters.anio || (filters.anio >= c.from && filters.anio <= c.to)),
      )
      if (!fits) return false
    }
    if (query) {
      const haystack = normalize(
        [p.name, p.code, p.description, getCategory(p.category)?.name, ...p.compat.map(compatLabel)].join(' '),
      )
      return query.split(/\s+/).every((word) => haystack.includes(word))
    }
    return true
  })
}

export function yearsFor(brandSlug?: string, modelSlug?: string) {
  const model = getModel(brandSlug, modelSlug)
  if (!model) return []
  const years: number[] = []
  for (let y = model.to; y >= model.from; y--) years.push(y)
  return years
}
