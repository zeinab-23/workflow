import { useTranslations } from "next-intl"
import { Heading } from "@/components/atoms/Heading"
import { Text } from "@/components/atoms/Text"
import { Button } from "@/components/atoms/Button"
import { FadeIn, SlideIn, ScaleIn } from "@/components/atoms/MotionWrappers"
import Image from "next/image"

export function HeroSection() {
  const t = useTranslations("Index")

  return (
    <section className="relative pt-32 pb-16 lg:pt-48 lg:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <FadeIn>
          <Heading as="h1" size="xl" align="center" className="max-w-4xl mx-auto mb-6 leading-tight">
            {t.rich("heroTitle", {
              cyan: (chunks) => <span className="text-primary">{chunks}</span>
            })}
          </Heading>
        </FadeIn>
        
        <SlideIn delay={0.2} direction="right">
          <Text size="lg" align="center" muted className="max-w-2xl mx-auto mb-10">
            {t("heroSubtitle")}
          </Text>
        </SlideIn>
        
        <FadeIn delay={0.4}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" href="#contact">{t("heroCta")}</Button>
            <Button size="lg" variant="outline" href="#contact">{t("heroVideo")}</Button>
          </div>
        </FadeIn>
        
        <ScaleIn delay={0.6}>
          <div className="mt-16 relative max-w-5xl mx-auto">
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 flex items-center justify-center relative">
              <Image
                src="/images/dashboard.png"
                alt="Workflow Dashboard"
                width={1280}
                height={800}
                className="w-full h-auto object-contain"
                priority
              />
            </div>
          </div>
        </ScaleIn>
      </div>
    </section>
  )
}
