import { useTranslations } from "next-intl"
import { Heading } from "@/components/atoms/Heading"
import { Text } from "@/components/atoms/Text"
import { Monitor, UserPlus, LineChart } from "lucide-react"

export function HowItWorksSection() {
  const t = useTranslations("Index")

  const steps = [
    { num: 1, title: t("hw1Title"), desc: t("hw1Desc"), icon: Monitor },
    { num: 2, title: t("hw2Title"), desc: t("hw2Desc"), icon: UserPlus },
    { num: 3, title: t("hw3Title"), desc: t("hw3Desc"), icon: LineChart },
  ]

  return (
    <section className="py-16 md:py-24 bg-gray-50 dark:bg-gray-900" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <Heading as="h2" size="lg" align="center" className="mb-4">
            {t.rich("howItWorksTitle", {
              cyan: (chunks) => <span className="text-primary">{chunks}</span>
            })}
          </Heading>
          <Text align="center" muted>{t("howItWorksSubtitle")}</Text>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.num} className="relative bg-white dark:bg-gray-950 px-8 pt-12 pb-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col items-center text-center mt-6 md:mt-0">
              
              {/* Number Badge overlapping the top border */}
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-primary/10 text-primary border-4 border-gray-50 dark:border-gray-900 flex items-center justify-center font-bold">
                {step.num}
              </div>

              {/* Icon */}
              <div className="w-16 h-16 rounded-xl bg-primary text-white flex items-center justify-center font-bold text-xl mb-6 shadow-md shadow-primary/30">
                <step.icon className="w-8 h-8" />
              </div>
              
              <Heading as="h3" size="sm" className="mb-4">
                {step.title}
              </Heading>
              <Text muted>{step.desc}</Text>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
