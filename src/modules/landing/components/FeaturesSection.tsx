import { useTranslations } from "next-intl"
import { Heading } from "@/components/atoms/Heading"
import { Text } from "@/components/atoms/Text"
import { FadeIn, SlideIn } from "@/components/atoms/MotionWrappers"
import { Kanban, Users, BarChart2 } from "lucide-react"
import Image from "next/image"

export function FeaturesSection() {
  const t = useTranslations("Index")

  const features = [
    {
      icon: Kanban,
      title: t("f1Title"),
      desc: t("f1Desc")
    },
    {
      icon: Users,
      title: t("f2Title"),
      desc: t("f2Desc")
    },
    {
      icon: BarChart2,
      title: t("f3Title"),
      desc: t("f3Desc")
    }
  ]

  return (
    <section className="py-16 md:py-24 bg-white dark:bg-gray-950" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* What is Workflow? Section */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 mb-24">
          <SlideIn direction="left" className="lg:w-1/2">
            <Heading as="h2" size="lg" className="mb-6">
              {t.rich("featuresTitle", {
                cyan: (chunks) => <span className="text-primary">{chunks}</span>
              })}
            </Heading>
            <Text size="lg" muted className="leading-relaxed">
              {t("featuresDesc")}
            </Text>
          </SlideIn>
          
          <SlideIn direction="right" delay={0.2} className="lg:w-1/2 w-full">
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-100 dark:border-gray-800 relative bg-gray-100 dark:bg-gray-800">
              <Image
                src="/images/companies.png"
                alt="Workflow App Screenshot"
                width={1280}
                height={800}
                className="w-full h-auto object-contain"
              />
            </div>
          </SlideIn>
        </div>

        {/* Core Features Section */}
        <FadeIn delay={0.4}>
          <div className="text-center mb-16">
            <Heading as="h3" size="lg" align="center" className="mb-4">
              {t.rich("coreFeaturesTitle", {
                cyan: (chunks) => <span className="text-primary">{chunks}</span>
              })}
            </Heading>
            <Text align="center" muted>{t("coreFeaturesSubtitle")}</Text>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {features.map((feature, idx) => (
              <FadeIn key={idx} delay={0.1 * idx} className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mb-6 text-white hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8" />
                </div>
                <Heading as="h4" size="sm" className="mb-3 font-bold text-gray-900 dark:text-white">
                  {feature.title}
                </Heading>
                <Text muted className="leading-relaxed">
                  {feature.desc}
                </Text>
              </FadeIn>
            ))}
          </div>
        </FadeIn>

      </div>
    </section>
  )
}
