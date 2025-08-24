'use client'

import React, { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { IBreadcrumb } from '@/lib/types/breadcrumb'
import { BsShop } from 'react-icons/bs'

const Breadcrumb = ({ isId, title }: { isId: boolean; title?: string }) => {
  const pathname = usePathname()
  const [breadcrumbs, setBreadcrumbs] = useState<IBreadcrumb[] | []>([])
  useEffect(() => {
    if (pathname) {
      const paths = pathname.split('/')
      paths.shift()

      const pathsArray = paths.map((path, i) => {
        return {
          breadcrumb: decodeURIComponent(path).replace(/-/g, ' '),
          href: '/' + paths.slice(0, i + 1).join('/'),
        }
      })

      if (isId && title) {
        pathsArray[pathsArray.length - 1].breadcrumb = `${title.substring(
          0,
          20
        )}...`
      }

      setBreadcrumbs(pathsArray)
    }
  }, [pathname, isId, title])

  if (!breadcrumbs) {
    return null
  }

  return (
    <div className="flex text-[11px] sm:text-sm text-palette-mute dark:text-slate-300 mt-4 md:-mt-4 mb-3 md:my-none overflow-auto whitespace-nowrap">
      <nav className="flex py-3 px-2 sm:px-5 leading-6">
        <ul className="flex items-center space-x-1 md:space-x-3">
          <li className="cursor-pointer">
            <Link href="/" className="flex pr-2">
              <span>
                <BsShop style={{ fontSize: '1.2rem' }} />
              </span>
              <span className="ml-1 hidden md:block">AasPaas Home Page</span>
            </Link>
          </li>
          {breadcrumbs.map((breadcrumb) => {
            return (
              <li className="flex items-center" key={breadcrumb.href}>
                <span>/</span>
                <Link href={breadcrumb.href} className="inline-block px-2">
                  {breadcrumb.breadcrumb}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}

export default Breadcrumb
