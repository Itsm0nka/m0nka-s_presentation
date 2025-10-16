"use client"

import { useEffect, useState } from "react"
import { Clock } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function TimelineSlide() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const steps = [
    {
      step: "1-bosqich",
      title: "Rejalashtirish",
      titleRu: "Планирование",
      description: "Loyiha maqsadlari va vazifalarini belgilash",
    },
    {
      step: "2-bosqich",
      title: "Ma'lumot yig'ish",
      titleRu: "Сбор данных",
      description: "Ijtimoiy tarmoqlardan xatolarni to'plash",
    },
    {
      step: "3-bosqich",
      title: "Tahlil qilish",
      titleRu: "Анализ",
      description: "Xatolarni lug'at bilan tekshirish",
    },
    {
      step: "4-bosqich",
      title: "Chat-log yaratish",
      titleRu: "Создание чат-лога",
      description: "Natijalarni rasmiylashtirish",
    },
    {
      step: "5-bosqich",
      title: "Taqdimot",
      titleRu: "Презентация",
      description: "Loyihani taqdim etish",
    },
  ]

  return (
    <div className="space-y-12">
      <div className={`text-center space-y-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
        <div className="flex items-center justify-center gap-3 mb-6">
          <Clock className="h-12 w-12 text-teal" />
          <h2 className="text-5xl md:text-6xl font-bold">Bosqichlar</h2>
        </div>
        <p className="text-xl text-slate-light italic">Этапы работы</p>
      </div>

      <div
        className={`max-w-4xl mx-auto relative ${isVisible ? "animate-fade-in-up" : "opacity-0"} [animation-delay:200ms]`}
      >
        {/* Timeline Line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-teal/30 hidden md:block" />

        <div className="space-y-6">
          {steps.map((step, index) => (
            <Card
              key={index}
              className="bg-slate/10 border-teal/30 p-6 hover:bg-slate/20 transition-all ml-0 md:ml-16 relative"
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[4.5rem] top-8 w-8 h-8 bg-teal rounded-full border-4 border-navy hidden md:flex items-center justify-center">
                <span className="text-xs font-bold">{index + 1}</span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-teal/20 text-teal rounded-lg text-sm font-semibold">{step.step}</span>
                </div>
                <h3 className="text-2xl font-bold">{step.title}</h3>
                <p className="text-slate-light italic text-sm">{step.titleRu}</p>
                <p className="text-lg leading-relaxed">{step.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
