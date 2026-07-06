import { useTranslations } from "next-intl"
import { Heading } from "@/components/atoms/Heading"
import { Text } from "@/components/atoms/Text"
import { Button } from "@/components/atoms/Button"

export function CtaSection() {
  const t = useTranslations("Index")

  return (
    <section className="py-16 md:py-24 bg-white dark:bg-gray-950 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <Heading as="h2" size="lg" align="center" className="mb-6">
          {t("ctaTitle")}
        </Heading>
        <Text align="center" className="mb-10 max-w-2xl mx-auto text-gray-600 dark:text-gray-400">
          {t("ctaSubtitle")}
        </Text>
        <Button variant="primary" size="lg" className="shadow-lg shadow-primary/20">
          {t("ctaBtn")}
        </Button>
      </div>
    </section>
  )
}
