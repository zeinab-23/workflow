import { useTranslations } from "next-intl"
import { Text } from "@/components/atoms/Text"
import { Link } from "@/i18n/routing"
import { Logo } from "@/components/atoms/Logo"
import { ThemeToggle } from "@/components/molecules/ThemeToggle"
import { LanguageSwitcher } from "@/components/molecules/LanguageSwitcher"

export function Footer() {
  const t = useTranslations("Index")

  return (
    <footer className="bg-white dark:bg-gray-950 pt-16 pb-8 border-t border-gray-100 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <Logo />
            </Link>
            <Text muted className="max-w-xs mb-6">
              {t("footerDesc")}
            </Text>
            <div className="flex gap-4 items-center">
              <ThemeToggle />
              <LanguageSwitcher />
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-6 uppercase tracking-wider text-sm">
              Links
            </h4>
            <ul className="space-y-4">
              <li><Link href="/" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">{t("footerHome")}</Link></li>
              <li><Link href="#features" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">{t("footerFeatures")}</Link></li>
              <li><Link href="#pricing" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">{t("footerPricing")}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-6 uppercase tracking-wider text-sm">
              Contact
            </h4>
            <ul className="space-y-4">
              <li><Link href="#contact" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">{t("footerContact")}</Link></li>
              <li><Link href="#contact" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">{t("footerSupport")}</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-100 dark:border-gray-800 text-center">
          <Text size="sm" muted>
            {t("footerCopy")}
          </Text>
        </div>
      </div>
    </footer>
  )
}
