'use client'

import store from '@/store'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { SessionProvider } from 'next-auth/react'
import { FC, ReactNode, useEffect } from 'react'
import { Provider } from 'react-redux'
import { Next13ProgressBar } from 'next13-progressbar'

interface LayoutProps {
  children: ReactNode
}

const queryClient = new QueryClient()

const Providers: FC<LayoutProps> = ({ children }) => {
  useEffect(() => {
    const preventMultipleClicks = (event: MouseEvent) => {
      if (event.detail > 1) {
        event.preventDefault()
      }
    }

    document.addEventListener('mousedown', preventMultipleClicks, false)

    // Cleanup function to remove the event listener when the component unmounts
    return () => {
      document.removeEventListener('mousedown', preventMultipleClicks, false)
    }
  }, [])
  return (
    <QueryClientProvider client={queryClient}>
      <SessionProvider>
        <Provider store={store}>
          {children}
          <Next13ProgressBar
            height="4px"
            color="#A71B4A"
            options={{ showSpinner: false }}
            showOnShallow
          />
        </Provider>
      </SessionProvider>
    </QueryClientProvider>
  )
}

export default Providers
