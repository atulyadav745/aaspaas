import { cn } from '@/lib/utils'
import type { Metadata, Viewport } from 'next'
import { Poppins } from 'next/font/google'
import { Outfit } from 'next/font/google'
import Providers from '@/components/Providers'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Toaster as Sonner } from '@/components/ui/Sonner'
import Metrics from './metrics'
import ogImage from './opengraph-image.png'
import Scroll from '@/components/Scroll'

import '@/styles/globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  fallback: ['sans-serif'],
  display: 'swap',
})

export const metadata: Metadata = {
  manifest: '/manifest.json',
  applicationName: 'AasPaas IIT BHU',
  metadataBase: new URL('https://aaspaasiitbhu.com'),
  title: {
    default: 'AasPaas IIT BHU',
    template: '%s - AasPaas IIT BHU',
  },
  description: `AasPaas is a second-hand product listing and buying platform that connects buyers and sellers within IIT BHU community.It's like OLX, but tailored for our needs and preferences. Whether you are looking for scooty, bike, cycles, electronics gadgets, ED-Kits, or anything else, you can find it on AasPaas at a bargain 💸`,
  icons: {
    icon: '/favicon.ico',
    apple: 'apple-touch-icon.png',
  },
  keywords: [
    'Aaspaas',
    'Aaspaas IIT BHU',
    'Aaspaas iit bhu',
    'aaspaas iit bhu',
    'IIT BHU',
    'IIT BHU Varanasi',
    'IIT Varanasi',
    'Secondhand',
    'Second-hand',
    'Old',
    'Used',
    'Product Listing',
    'platform',
  ],
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
    googleBot: 'index, follow',
  },
  referrer: 'origin',
  creator: 'SaiRev',
  authors: { url: 'https://github.com/SaiRev0', name: 'SaiRev' },
  openGraph: {
    title: {
      default: 'AasPaas IIT BHU',
      template: '%s - AasPaas IIT BHU',
    },
    description: `AasPaas is a second-hand product listing and buying platform that connects buyers and sellers within IIT BHU community.It's like OLX, but tailored for our needs and preferences. Whether you are looking for scooty, bike, cycles, electronics gadgets, ED-Kits, or anything else, you can find it on AasPaas at a bargain 💸`,
    url: 'https://aaspaasiitbhu.com',
    siteName: 'AasPaas IIT BHU',
    locale: 'en_US',
    type: 'website',
    countryName: 'India',
    images: {
      alt: 'AasPaas IIT BHU',
      url: ogImage.src,
      width: ogImage.width,
      height: ogImage.height,
      type: 'image/png',
    },
    emails: 'aaspaasiitbhu@gmail.com',
  },
  twitter: {
    images: [
      {
        url: ogImage.src,
        width: ogImage.width,
        height: ogImage.height,
      },
    ],
    card: 'summary_large_image',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'AasPaas IIT BHU',
  },
  verification: {
    google: 'google',
  },
  category: 'E-commerce',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#a71b4a',
}

export default function RootLayout({
  children,
  authModal,
}: {
  children: React.ReactNode
  authModal: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={cn(
        'light bg-white text-slate-900 antialiased',
        poppins.variable,
        outfit.variable
      )}
    >
      <body className="flex min-h-[100vh] flex-col px-2 xl:px-8">
        <Scroll />
        <Providers>
          <Header />

          {authModal}

          <main className="flex-grow md:mt-32">
            {children}
            <Metrics />
            <SpeedInsights />
          </main>
          <Footer />
        </Providers>
        <Sonner />
      </body>
    </html>
  )
}
