"use client"

import { useEffect, useState } from "react"
import { Target, CheckCircle2 } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function GoalSlide() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const goals = [
    {
      uz: "Ijtimoiy tarmoqlardagi til xatolarini aniqlash",
      ru: "Выявить языковые ошибки в социальных сетях",
    },
    {
      uz: "Xatolarni to'g'rilash va tahlil qilish",
      ru: "Исправить и проанализировать ошибки",
    },
    {
      uz: "Chat-log yaratish va namuna ko'rsatish",
      ru: "Создать чат-лог и показать примеры",
    },
    {
      uz: "Yoshlar orasida til madaniyatini oshirish",
      ru: "Повысить языковую культуру среди молодежи",
    },
  ]

  return (
    <div className="space-y-12">
      <div className={`text-center space-y-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
        <div className="flex items-center justify-center gap-3 mb-6">
          <Target className="h-12 w-12 text-teal" />
          <h2 className="text-5xl md:text-6xl font-bold">Maqsad</h2>
        </div>
        <p className="text-xl text-slate-light italic">Цель проекта</p>
      </div>

      <div
        className={`max-w-4xl mx-auto space-y-6 ${isVisible ? "animate-fade-in-up" : "opacity-0"} [animation-delay:200ms]`}
      >
        {goals.map((goal, index) => (
          <Card
            key={index}
            className="bg-slate/10 border-teal/30 p-6 hover:bg-slate/20 transition-all hover:scale-[1.02]"
            style={{ animationDelay: `${(index + 1) * 100}ms` }}
          >
            <div className="flex items-start gap-4">
              <div className="bg-teal/20 p-2 rounded-lg flex-shrink-0">
                <CheckCircle2 className="h-6 w-6 text-teal" />
              </div>
              <div className="space-y-2 flex-1">
                <p className="text-xl font-semibold">{goal.uz}</p>
                <p className="text-slate-light italic">{goal.ru}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
