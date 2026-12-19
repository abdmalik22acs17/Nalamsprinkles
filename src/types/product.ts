export type Category =
  | 'Traditional Podi'
  | 'Health Mix & Malt'
  | 'Rice & Flour'
  | 'Fruits & Nuts'
  | 'Baby Food'

export type BilingualText = {
  ta: string
  en: string
}

export type ProductVariant = {
  id: string
  weight: string
  price: number | null
  inStock: boolean | null
}

export type Product = {
  slug: string
  name: BilingualText
  category: Category
  description: BilingualText
  ingredients: BilingualText[]
  howToUse: BilingualText[]
  benefits: BilingualText[]
  bestFor: BilingualText[]
  variants: ProductVariant[]
  allergy?: BilingualText
  badge?: BilingualText
  intendedAge?: BilingualText
  image: string
  storage?: BilingualText
  shelfLife?: BilingualText
  preservativeInfo?: BilingualText
  manufacturingInfo?: BilingualText
  deliveryInfo?: BilingualText
}
