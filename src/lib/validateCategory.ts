import menuItems from '@/mock/menuItems'

export const validateCategories = (
  category: string,
  subCategory: string,
  subSubCategory: string
): boolean => {
  const categoryItem = menuItems.find((item) => item.name === category)
  if (!categoryItem) return false

  const subCategoryItem = categoryItem.subcategories.find(
    (sub) => sub.name === subCategory
  )
  if (!subCategoryItem) return false

  const subSubCategoryItem = subCategoryItem.subsubcategories.find(
    (subsub) => subsub.name === subSubCategory
  )
  return !!subSubCategoryItem
}
