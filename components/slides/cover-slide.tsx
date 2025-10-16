"use client"

import { useEffect, useState } from "react"
import { MessageSquare } from "lucide-react"

export default function CoverSlide() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center space-y-8">
      <div className={`space-y-6 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
        <div className="flex items-center justify-center mb-8">
          <div className="bg-teal/20 p-6 rounded-2xl">
            <MessageSquare className="h-16 w-16 text-teal" />
          </div>
        </div>

        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-balance">Chat-log Loyihasi</h1>

        <p className="text-2xl md:text-3xl text-slate-light">Ijtimoiy tarmoqlardagi til xatolarini tahlil qilish</p>

        <p className="text-lg text-slate italic">Анализ языковых ошибок в социальных сетях</p>

        <div className="pt-8 space-y-2">
          <p className="text-xl font-semibold text-teal">O'zbek tili | 8-sinf</p>
        </div>
      </div>

      <div className={`pt-12 space-y-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"} [animation-delay:300ms]`}>
        <p className="text-slate-light">Loyiha muallifi:</p>
        <div className="flex flex-wrap items-center justify-center gap-4 text-lg">
          <span className="px-4 py-2 bg-warm-red/20 text-warm-red rounded-lg font-semibold border border-warm-red/30">
            Azizbek (Rahbar)
          </span>
          <span className="px-4 py-2 bg-slate/20 text-white rounded-lg border border-slate/30">Aziz</span>
          <span className="px-4 py-2 bg-slate/20 text-white rounded-lg border border-slate/30">Komiljon</span>
          <span className="px-4 py-2 bg-slate/20 text-white rounded-lg border border-slate/30">Kamron</span>
          <span className="px-4 py-2 bg-slate/20 text-white rounded-lg border border-slate/30">Nuraziz</span>
        </div>
      </div>


    </div>
  )
}
