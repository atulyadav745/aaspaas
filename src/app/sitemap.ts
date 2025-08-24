import { MetadataRoute } from 'next'
import menuItems from '@/mock/menuItems'
import { menuItem } from '@/lib/types/menuItems'

export default function sitemap(): MetadataRoute.Sitemap {
  const categories: MetadataRoute.Sitemap = menuItems.flatMap(
    ({ name, subcategories }: menuItem) => {
      const categoryUrl = `${process.env.NEXT_PUBLIC_URL}/${name}`
      const subcategoryUrls = subcategories.flatMap((subcategory) => {
        const subcategoryUrl = `${categoryUrl}/${subcategory.name}`
        const subSubcategoryUrls = subcategory.subsubcategories.map(
          (subSubcategory) => ({
            url: `${subcategoryUrl}/${subSubcategory.name}`,
            changeFrequency: 'weekly' as const,
          })
        )
        return [
          { url: subcategoryUrl, changeFrequency: 'weekly' as const },
          ...subSubcategoryUrls,
        ]
      })
      return [
        { url: categoryUrl, changeFrequency: 'weekly' as const },
        ...subcategoryUrls,
      ]
    }
  )

  return [
    {
      url: `${process.env.NEXT_PUBLIC_URL}`,
      changeFrequency: 'weekly',
    },
    {
      url: `${process.env.NEXT_PUBLIC_URL}/about`,
      changeFrequency: 'weekly',
    },
    {
      url: `${process.env.NEXT_PUBLIC_URL}/product/new`,
      changeFrequency: 'weekly',
    },
    {
      url: `${process.env.NEXT_PUBLIC_URL}/product/my`,
      changeFrequency: 'weekly',
    },
    {
      url: `${process.env.NEXT_PUBLIC_URL}/product/my-bids`,
      changeFrequency: 'weekly',
    },
    {
      url: `${process.env.NEXT_PUBLIC_URL}/contact`,
      changeFrequency: 'weekly',
    },
    ...categories,
  ]
}
