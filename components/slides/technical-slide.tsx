"use client"

import { useEffect, useState } from "react"
import { Code, Download, Copy, Check } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function TechnicalSlide() {
  const [isVisible, setIsVisible] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])



  const handleDownload = () => {
    alert("ZIP fayl yuklab olinmoqda... (Demo)")
  }

  return (
    <div className="space-y-12">
      <div className={`text-center space-y-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
        <div className="flex items-center justify-center gap-3 mb-6">
          <Code className="h-12 w-12 text-teal" />
          <h2 className="text-5xl md:text-6xl font-bold">Texnik qism</h2>
        </div>
        <p className="text-xl text-slate-light italic">Техническое приложение</p>
      </div>

      <div
        className={`max-w-5xl mx-auto space-y-8 ${isVisible ? "animate-fade-in-up" : "opacity-0"} [animation-delay:200ms]`}
      >
        <Card className="bg-slate/10 border-teal/30 p-8 space-y-6">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">React Komponent</h3>
            <p className="text-slate-light leading-relaxed">
              Loyiha taqdimoti uchun to'liq responsive React komponenti. Mobile, planshet, desktop va TV ekranlar uchun
              moslashtirilgan.
            </p>
            <p className="text-sm text-slate-light italic">
              Полностью адаптивный React-компонент для презентации проекта.
            </p>
          </div>

    
        </Card>

        <Card className="bg-navy border-slate/30 p-6">
          <h4 className="text-xl font-bold mb-4">Texnik xususiyatlar:</h4>
          <ul className="space-y-3 text-slate-light">
            <li className="flex items-start gap-2">
              <span className="text-teal">•</span>
              <span>React + JavaScript + Next + Tailwind CSS</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal">•</span>
              <span>Responsive: Mobile (420px) → TV (1920px)</span>
            </li>
    
        
          </ul>
        </Card>
      </div>
    </div>
  )
}
