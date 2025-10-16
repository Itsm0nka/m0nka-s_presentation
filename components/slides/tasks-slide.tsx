"use client"

import { useEffect, useState } from "react"
import { ListChecks, Search, BookCheck, MessageSquare, FileCheck } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function TasksSlide() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const tasks = [
    {
      icon: Search,
      title: "Monitoring",
      titleRu: "Мониторинг",
      description: "Ijtimoiy tarmoqlarni kuzatish",
      color: "teal",
    },
    {
      icon: FileCheck,
      title: "Xatolarni yig'ish",
      titleRu: "Сбор ошибок",
      description: "Til xatolarini to'plash",
      color: "warm-red",
    },
    {
      icon: BookCheck,
      title: "Imlo lug'ati",
      titleRu: "Орфографический словарь",
      description: "Lug'at bilan tekshirish",
      color: "teal",
    },
    {
      icon: MessageSquare,
      title: "Chat-log yaratish",
      titleRu: "Создание чат-лога",
      description: "Natijalarni rasmiylashtirish",
      color: "warm-red",
    },
  ]

  return (
    <div className="space-y-12">
      <div className={`text-center space-y-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
        <div className="flex items-center justify-center gap-3 mb-6">
          <ListChecks className="h-12 w-12 text-teal" />
          <h2 className="text-5xl md:text-6xl font-bold">Topshiriqlar</h2>
        </div>
        <p className="text-xl text-slate-light italic">Задачи проекта</p>
      </div>

      <div
        className={`max-w-5xl mx-auto grid md:grid-cols-2 gap-6 ${isVisible ? "animate-fade-in-up" : "opacity-0"} [animation-delay:200ms]`}
      >
        {tasks.map((task, index) => {
          const Icon = task.icon
          const colorClass =
            task.color === "teal"
              ? "text-teal border-teal/30 bg-teal/5"
              : "text-warm-red border-warm-red/30 bg-warm-red/5"
          const iconBg = task.color === "teal" ? "bg-teal/20" : "bg-warm-red/20"

          return (
            <Card
              key={index}
              className={`${colorClass} p-6 hover:scale-[1.02] transition-all`}
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              <div className="space-y-4">
                <div className={`${iconBg} w-14 h-14 rounded-xl flex items-center justify-center`}>
                  <Icon className="h-7 w-7" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">{task.title}</h3>
                  <p className="text-slate-light italic text-sm">{task.titleRu}</p>
                  <p className="text-lg leading-relaxed">{task.description}</p>
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
