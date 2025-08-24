import { toast as sonner } from 'sonner'
import { useRouter } from 'next13-progressbar'

export const useCustomToasts = () => {
  const router = useRouter()
  const loginToast = () => {
    sonner.error('Login required', {
      description: 'You need to be logged in to continue',
      action: {
        label: 'Login',
        onClick: () => {
          sonner.dismiss()
          router.push('/sign-in')
        },
      },
    })
  }

  return { loginToast }
}
