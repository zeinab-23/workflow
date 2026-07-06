"use client"

import * as React from "react"
import { useLocale } from "next-intl"
import { useRouter, usePathname } from "@/i18n/routing"

export function LanguageSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  const switchLanguage = () => {
    const nextLocale = locale === 'ar' ? 'en' : 'ar'
    router.replace(pathname, { locale: nextLocale })
  }

  return (
    <button
      onClick={switchLanguage}
      className="inline-flex items-center justify-center rounded-md px-3 h-9 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 text-sm font-medium text-gray-700 dark:text-gray-300"
      aria-label="Switch language"
    >
      {locale === 'ar' ? 'English' : 'عربي'}
    </button>
  )
}
