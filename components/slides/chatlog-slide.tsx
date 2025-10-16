"use client"

import { useEffect, useState } from "react"
import { MessageSquare, X, Check, Info } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function ChatLogSlide() {
  const [isVisible, setIsVisible] = useState(false)
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const examples = [
    {
      wrong: "salom qalaysan",
      correct: "Salom, qalaysan?",
      explanation: "Bosh harf va tinish belgilari qo'shildi",
      reason: "Tezlik uchun qisqartirilgan",
    },
    {
      wrong: "bugun nimalar qilvopsan",
      correct: "Bugun nimalar qilyapsan?",
      explanation: "Imlo xatosi to'g'rilandi, savol belgisi qo'shildi",
      reason: "Talaffuzga asoslangan yozuv",
    },
    {
      wrong: "yaxshi gap yoq",
      correct: "Yaxshi, gap yo'q.",
      explanation: "Tinish belgilari va to'g'ri imlo",
      reason: "Rasmiy bo'lmagan muloqot",
    },
  ]

  return (
    <div className="space-y-12">
      <div className={`text-center space-y-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
        <div className="flex items-center justify-center gap-3 mb-6">
          <MessageSquare className="h-12 w-12 text-teal" />
          <h2 className="text-5xl md:text-6xl font-bold">Chat-log namunasi</h2>
        </div>
        <p className="text-xl text-slate-light italic">Пример чат-лога</p>
      </div>

      <div
        className={`max-w-5xl mx-auto space-y-6 ${isVisible ? "animate-fade-in-up" : "opacity-0"} [animation-delay:200ms]`}
      >
        {examples.map((example, index) => (
          <Card key={index} className="bg-slate/10 border-slate/30 overflow-hidden hover:border-teal/50 transition-all">
            <div className="grid md:grid-cols-2 divide-x divide-slate/30">
              {/* Wrong Form */}
              <div className="p-6 bg-warm-red/5 space-y-3">
                <div className="flex items-center gap-2 text-warm-red">
                  <X className="h-5 w-5" />
                  <span className="font-semibold">Noto'g'ri</span>
                </div>
                <p className="text-xl font-mono bg-navy/50 p-4 rounded-lg">{example.wrong}</p>
              </div>

              {/* Correct Form */}
              <div className="p-6 bg-teal/5 space-y-3">
                <div className="flex items-center gap-2 text-teal">
                  <Check className="h-5 w-5" />
                  <span className="font-semibold">To'g'ri</span>
                </div>
                <p className="text-xl font-mono bg-navy/50 p-4 rounded-lg">{example.correct}</p>
              </div>
            </div>

            {/* Expandable Explanation */}
            <div className="border-t border-slate/30">
              <Button
                variant="ghost"
                className="w-full py-4 text-slate-light hover:text-white hover:bg-slate/10 rounded-none"
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
              >
                <Info className="h-4 w-4 mr-2" />
                {expandedIndex === index ? "Yashirish" : "Tafsilotlar"}
              </Button>

              {expandedIndex === index && (
                <div className="p-6 bg-navy/50 space-y-4 animate-fade-in-up">
                  <div>
                    <p className="text-sm text-slate-light mb-1">Izoh:</p>
                    <p className="text-lg">{example.explanation}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-light mb-1">Sabab:</p>
                    <p className="text-lg italic">"{example.reason}"</p>
                  </div>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
