import { z } from 'zod'

export const newProductValidator = z.object({
  title: z
    .string()
    .trim()
    .min(1, { message: 'Product title is required' })
    .min(10, { message: 'Minimum 10 characters are required in Title' })
    .transform((value) => value.replace(/-/g, '')),
  description: z
    .string()
    .transform((value) => value.replace(/\s+/g, ' '))
    .pipe(
      z.string().trim().min(1, { message: 'Description is required' }).min(20, {
        message: 'Minimum 20 characters are required in Description',
      })
    ),
  price: z.string().refine(
    (v) => {
      let n = Number(v)
      return !isNaN(n) && v?.length > 0
    },
    { message: 'Enter a valid Price' }
  ),

  category: z.string().min(1, { message: 'Category is required' }),
  subCategory: z.string().min(1, { message: 'Category is required' }),
  subSubCategory: z.string().min(1, { message: 'Category is required' }),
  images: z
    .array(
      z.object({
        public_id: z.string(),
        url: z.string().url(),
      })
    ) // To enforce a minimum of  2 items and a maximum of  5 items
    .refine((files) => files.length >= 2 && files.length <= 5, {
      message: 'There must be between 2 and  5 images.',
    }),
  isPublic: z.boolean().default(true),
})

export type newProductFormData = z.infer<typeof newProductValidator> & {
  [key: string]: any
}
