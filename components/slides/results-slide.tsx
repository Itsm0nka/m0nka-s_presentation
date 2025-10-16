"use client"

import { useEffect, useState } from "react"
import { TrendingUp, ArrowRight } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function ResultsSlide() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="space-y-12">
      <div className={`text-center space-y-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
        <div className="flex items-center justify-center gap-3 mb-6">
          <TrendingUp className="h-12 w-12 text-teal" />
          <h2 className="text-5xl md:text-6xl font-bold">Natijalar</h2>
        </div>
        <p className="text-xl text-slate-light italic">Результаты</p>
      </div>

      <div
        className={`max-w-5xl mx-auto space-y-8 ${isVisible ? "animate-fade-in-up" : "opacity-0"} [animation-delay:200ms]`}
      >
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="bg-teal/10 border-teal/30 p-6 text-center space-y-2">
            <p className="text-5xl font-bold text-teal">50+</p>
            <p className="text-lg">Xatolar topildi</p>
            <p className="text-sm text-slate-light italic">Найдено ошибок</p>
          </Card>

          <Card className="bg-warm-red/10 border-warm-red/30 p-6 text-center space-y-2">
            <p className="text-5xl font-bold text-warm-red">100%</p>
            <p className="text-lg">To'g'rilandi</p>
            <p className="text-sm text-slate-light italic">Исправлено</p>
          </Card>

          <Card className="bg-teal/10 border-teal/30 p-6 text-center space-y-2">
            <p className="text-5xl font-bold text-teal">5</p>
            <p className="text-lg">Jamoa a'zolari</p>
            <p className="text-sm text-slate-light italic">Членов команды</p>
          </Card>
        </div>

        <Card className="bg-slate/10 border-slate/30 p-8">
          <h3 className="text-3xl font-bold mb-6 text-center">Oldin va Keyin</h3>
          <p className="text-center text-slate-light italic mb-8">До и После</p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="bg-warm-red/10 border border-warm-red/30 rounded-lg p-4">
                <p className="text-sm text-warm-red font-semibold mb-2">❌ OLDIN</p>
                <div className="space-y-2 text-sm">
                  <p>"salom qalaysan bugun nimalar qilvopsan"</p>
                  <p>"yaxshi gap yoq"</p>
                  <p>"maktabga borasanmi"</p>
                </div>
              </div>
              <p className="text-xs text-slate-light text-center">Tinish belgilari yo'q, imlo xatolari</p>
            </div>

            <div className="flex items-center justify-center">
              <ArrowRight className="h-8 w-8 text-teal" />
            </div>

            <div className="space-y-4 md:col-start-2">
              <div className="bg-teal/10 border border-teal/30 rounded-lg p-4">
                <p className="text-sm text-teal font-semibold mb-2">✓ KEYIN</p>
                <div className="space-y-2 text-sm">
                  <p>"Salom, qalaysan? Bugun nimalar qilyapsan?"</p>
                  <p>"Yaxshi, gap yo'q."</p>
                  <p>"Maktabga borasanmi?"</p>
                </div>
              </div>
              <p className="text-xs text-slate-light text-center">To'g'ri imlo, tinish belgilari</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
