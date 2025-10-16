"use client"

import { useEffect, useState } from "react"
import { Award, Users, Search, BookOpen, Edit } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function SkillsSlide() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const skills = [
    {
      icon: Users,
      title: "Jamoaviy ish",
      titleRu: "Командная работа",
      description: "Hamkorlikda ishlash ko'nikmalari",
    },
    {
      icon: Search,
      title: "Tahlil qilish",
      titleRu: "Анализ",
      description: "Ma'lumotlarni tahlil qilish",
    },
    {
      icon: BookOpen,
      title: "Lug'at bilan ishlash",
      titleRu: "Работа со словарем",
      description: "Imlo lug'atidan foydalanish",
    },
    {
      icon: Edit,
      title: "Tahrirlash",
      titleRu: "Редактирование",
      description: "Matnlarni to'g'rilash va tahrirlash",
    },
  ]

  return (
    <div className="space-y-12">
      <div className={`text-center space-y-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
        <div className="flex items-center justify-center gap-3 mb-6">
          <Award className="h-12 w-12 text-teal" />
          <h2 className="text-5xl md:text-6xl font-bold">Ko'nikmalar</h2>
        </div>
        <p className="text-xl text-slate-light italic">Развитые навыки</p>
      </div>

      <div
        className={`max-w-5xl mx-auto grid md:grid-cols-2 gap-6 ${isVisible ? "animate-fade-in-up" : "opacity-0"} [animation-delay:200ms]`}
      >
        {skills.map((skill, index) => {
          const Icon = skill.icon

          return (
            <Card
              key={index}
              className="bg-slate/10 border-teal/30 p-8 hover:bg-slate/20 hover:scale-[1.02] transition-all"
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="bg-teal/20 p-3 rounded-xl flex-shrink-0">
                  <Icon className="h-8 w-8 text-teal" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">{skill.title}</h3>
                  <p className="text-slate-light italic text-sm">{skill.titleRu}</p>
                  <p className="text-lg leading-relaxed">{skill.description}</p>
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
