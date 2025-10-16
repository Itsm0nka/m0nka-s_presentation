"use client"

import { useEffect, useState } from "react"
import { BookOpen, FileText, Target } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function SummarySlide() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="space-y-12">
      <div className={`text-center space-y-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
        <div className="flex items-center justify-center gap-3 mb-6">
          <BookOpen className="h-12 w-12 text-teal" />
          <h2 className="text-5xl md:text-6xl font-bold">Loyiha haqida</h2>
        </div>
        <p className="text-xl text-slate-light italic">О проекте</p>
      </div>

      <div
        className={`max-w-4xl mx-auto space-y-8 ${isVisible ? "animate-fade-in-up" : "opacity-0"} [animation-delay:200ms]`}
      >
        <Card className="bg-slate/10 border-slate/30 p-8 space-y-6">
          <div className="space-y-4">
            <h3 className="text-3xl font-bold text-teal">Chat-log nima?</h3>
            <p className="text-xl leading-relaxed">
              Chat-log — bu ijtimoiy tarmoqlardagi suhbatlardan olingan xatolar va ularning to'g'ri shakllari
              ko'rsatilgan jurnal.
            </p>
            <p className="text-lg text-slate-light italic">
              Чат-лог — это журнал ошибок из социальных сетей с правильными формами.
            </p>
          </div>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="bg-navy border-teal/30 p-6 space-y-4">
            <FileText className="h-8 w-8 text-teal" />
            <h4 className="text-xl font-semibold">Format</h4>
            <p className="text-slate-light leading-relaxed">
              Ikki ustunli jadval: noto'g'ri shakl va to'g'ri shakl, izoh bilan
            </p>
          </Card>

          <Card className="bg-navy border-warm-red/30 p-6 space-y-4">
            <Target className="h-8 w-8 text-warm-red" />
            <h4 className="text-xl font-semibold">Maqsad</h4>
            <p className="text-slate-light leading-relaxed">
              Yoshlarga to'g'ri yozish madaniyatini o'rgatish va xatolardan saboq olish
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}
