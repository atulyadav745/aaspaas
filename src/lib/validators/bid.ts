import { z } from 'zod'

export const newBidValidator = z.object({
  price: z.string().refine(
    (v) => {
      let n = Number(v)
      return !isNaN(n) && v?.length > 0
    },
    { message: 'Enter a valid Price' }
  ),
  message: z.string(),
  productId: z.string(),
})

export type newBidFormData = z.infer<typeof newBidValidator>
