"use client"

import { useEffect, useState } from "react"
import { AlertCircle, MessageCircle } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function ProblemSlide() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="space-y-12">
      <div className={`text-center space-y-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
        <div className="flex items-center justify-center gap-3 mb-6">
          <AlertCircle className="h-12 w-12 text-warm-red" />
          <h2 className="text-5xl md:text-6xl font-bold">Muammo</h2>
        </div>
        <p className="text-xl text-slate-light italic">Проблема</p>
      </div>

      <div
        className={`max-w-4xl mx-auto space-y-8 ${isVisible ? "animate-fade-in-up" : "opacity-0"} [animation-delay:200ms]`}
      >
        <Card className="bg-slate/10 border-slate/30 p-8">
          <p className="text-2xl md:text-3xl text-center leading-relaxed text-balance text-white">
            Ijtimoiy tarmoqlarda yozma til me'yorlarining buzilishi va xatolar ko'paymoqda
          </p>
          <p className="text-lg text-slate-light text-center mt-4 italic">
            Нарушение норм письменного языка и рост ошибок в социальных сетях
          </p>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="bg-navy border-warm-red/30 p-6 space-y-4">
            <div className="flex items-start gap-3">
              <MessageCircle className="h-6 w-6 text-warm-red mt-1 flex-shrink-0" />
              <div className="space-y-2">
                <p className="font-semibold text-lg">Chat namunasi:</p>
                <div className="bg-slate/20 rounded-lg p-4 space-y-2 text-sm">
                  <p className="text-warm-red">❌ "salom qalaysan bugun nimalar qilyapsan"</p>
                  <p className="text-slate-light text-xs">Tinish belgilari yo'q, imlo xatolari</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="bg-navy border-teal/30 p-6 space-y-4">
            <div className="flex items-start gap-3">
              <MessageCircle className="h-6 w-6 text-teal mt-1 flex-shrink-0" />
              <div className="space-y-2">
                <p className="font-semibold text-lg">To'g'ri shakl:</p>
                <div className="bg-slate/20 rounded-lg p-4 space-y-2 text-sm">
                  <p className="text-teal">✓ "Salom, qalaysan? Bugun nimalar qilyapsan?"</p>
                  <p className="text-slate-light text-xs">Tinish belgilari, to'g'ri imlo</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
