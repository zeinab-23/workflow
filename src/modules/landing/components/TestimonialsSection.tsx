import { useTranslations } from "next-intl"
import { Heading } from "@/components/atoms/Heading"
import { Text } from "@/components/atoms/Text"
import { Quote } from "lucide-react"
import Image from "next/image"

export function TestimonialsSection() {
  const t = useTranslations("Index")

  const testimonials = [
    { text: t("t1"), name: t("t1Name"), emoji: "👨‍💻" },
    { text: t("t2"), name: t("t2Name"), emoji: "👩‍💼" },
    { text: t("t3"), name: t("t3Name"), emoji: "👨‍🎨" }
  ]

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Heading as="h2" size="lg" align="center" className="max-w-3xl mx-auto mb-16">
          {t("testimonialsTitle")}
        </Heading>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testi, idx) => (
            <div key={idx} className="bg-white dark:bg-gray-950 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 relative pt-16">
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary opacity-30" />
              
              <div className="absolute top-6 left-6 w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-2xl">
                {testi.emoji}
              </div>

              <Text className="mb-8 mt-2 text-gray-700 dark:text-gray-300 min-h-[80px]">
                {testi.text}
              </Text>
              <Text size="sm" className="font-bold text-gray-900 dark:text-white">
                {testi.name}
              </Text>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
