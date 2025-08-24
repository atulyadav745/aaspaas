import { IconType } from 'react-icons'

export interface menuItem {
  id: number
  name: string
  icon: IconType
  subcategories: Subcategory[]
}

export interface Subcategory {
  id: number
  name: string
  icon: IconType
  subsubcategories: SubSubcategory[]
}

export interface SubSubcategory {
  id: number
  name: string
  hierarchy: string[]
}
