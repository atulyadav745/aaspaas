export interface IDropDown {
  name: string
  url?: string
  subsubcategories: IDropDownProps[]
}

export interface IDropDownProps {
  id: number
  name: string
  hierarchy: string[]
}
