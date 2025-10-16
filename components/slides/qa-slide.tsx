"use client"

import { useEffect, useState } from "react"
import { MessageCircle, Mail, Phone } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function QASlide() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="space-y-12">


      <div
        className={`max-w-3xl mx-auto space-y-6 ${isVisible ? "animate-fade-in-up" : "opacity-0"} [animation-delay:300ms]`}
      >
  

        <Card className="bg-navy border-teal/30 p-6 text-center">
          <p className="text-6xl md:text-7xl font-bold text-teal mb-4">Rahmat!</p>
          <p className="text-4xl md:text-5xl text-slate-light italic">Спасибо!</p>
        </Card>

        <div className="text-center pt-8">
          <p className="text-sm text-slate-light">8-sinf O'zbek tili loyihasi • 2025 o'quv yili</p>
        </div>
      </div>
    </div>
  )
}
