"use client"

import { useEffect, useState } from "react"
import { Lightbulb, TrendingUp } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function ConclusionSlide() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="space-y-12">
      <div className={`text-center space-y-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
        <div className="flex items-center justify-center gap-3 mb-6">
          <Lightbulb className="h-12 w-12 text-teal" />
          <h2 className="text-5xl md:text-6xl font-bold">Xulosa</h2>
        </div>
        <p className="text-xl text-slate-light italic">Заключение</p>
      </div>

      <div
        className={`max-w-4xl mx-auto space-y-8 ${isVisible ? "animate-fade-in-up" : "opacity-0"} [animation-delay:200ms]`}
      >
        <Card className="bg-teal/10 border-teal/30 p-10 text-center space-y-6">
          <TrendingUp className="h-16 w-16 text-teal mx-auto" />
          <h3 className="text-3xl md:text-4xl font-bold text-balance">
            Til madaniyatini oshirish — har birimizning mas'uliyatimiz!
          </h3>
          <p className="text-xl text-slate-light italic">
            Повышение языковой культуры — ответственность каждого из нас!
          </p>
        </Card>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="bg-slate/10 border-slate/30 p-6 text-center space-y-3">
            <p className="text-4xl font-bold text-teal">✓</p>
            <p className="text-lg">To'g'ri yozing</p>
            <p className="text-sm text-slate-light italic">Пишите правильно</p>
          </Card>

          <Card className="bg-slate/10 border-slate/30 p-6 text-center space-y-3">
            <p className="text-4xl font-bold text-teal">✓</p>
            <p className="text-lg">Lug'atdan foydalaning</p>
            <p className="text-sm text-slate-light italic">Используйте словарь</p>
          </Card>

          <Card className="bg-slate/10 border-slate/30 p-6 text-center space-y-3">
            <p className="text-4xl font-bold text-teal">✓</p>
            <p className="text-lg">Boshqalarga o'rgating</p>
            <p className="text-sm text-slate-light italic">Учите других</p>
          </Card>
        </div>

        <Card className="bg-navy border-warm-red/30 p-8 text-center">
          <p className="text-2xl font-semibold text-balance">
            Keling, ijtimoiy tarmoqlarda ham o'zbek tilini hurmat qilaylik!
          </p>
          <p className="text-lg text-slate-light italic mt-4">Давайте уважать узбекский язык и в социальных сетях!</p>
        </Card>
      </div>
    </div>
  )
}
