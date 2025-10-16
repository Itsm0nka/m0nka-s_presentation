"use client"

import { useEffect, useState } from "react"
import { Users, Crown, Search, UserCheck, Mic } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function TeamSlide() {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedMember, setSelectedMember] = useState<number | null>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const team = [
    {
      name: "Azizbek",
      role: "Loyiha rahbari va ma'ruzachi",
      roleRu: "Руководитель проекта и докладчик",
      responsibilities: "Loyihani boshqarish, taqdimot tayyorlash va o'tkazish",
      icon: Crown,
      color: "warm-red",
      isLeader: true,
    },
    {
      name: "Aziz",
      role: "Tadqiqotchi",
      roleRu: "Исследователь",
      responsibilities: "Ma'lumotlarni yig'ish va tahlil qilish",
      icon: Search,
      color: "teal",
      isLeader: false,
    },
    {
      name: "Komiljon",
      role: "Ishtirokchi",
      roleRu: "Участник",
      responsibilities: "Loyihada yordam berish va qo'llab-quvvatlash",
      icon: UserCheck,
      color: "teal",
      isLeader: false,
    },
    {
      name: "Kamron",
      role: "Tadqiqotchi",
      roleRu: "Исследователь",
      responsibilities: "Resurslar va ma'lumotlar topish",
      icon: Search,
      color: "teal",
      isLeader: false,
    },
    {
      name: "Nuraziz",
      role: "Ma'ruzachi yordamchisi",
      roleRu: "Помощник докладчика",
      responsibilities: "Nutq tayyorlashda yordam berish",
      icon: Mic,
      color: "teal",
      isLeader: false,
    },
  ]

  return (
    <div className="space-y-12">
      <div className={`text-center space-y-4 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
        <div className="flex items-center justify-center gap-3 mb-6">
          <Users className="h-12 w-12 text-teal" />
          <h2 className="text-5xl md:text-6xl font-bold">Bizning jamoa</h2>
        </div>
        <p className="text-xl text-slate-light italic">Наша команда</p>
      </div>

      <div
        className={`max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6 ${isVisible ? "animate-fade-in-up" : "opacity-0"} [animation-delay:200ms]`}
      >
        {team.map((member, index) => {
          const Icon = member.icon
          const isSelected = selectedMember === index
          const colorClass =
            member.color === "warm-red" ? "border-warm-red/50 bg-warm-red/10" : "border-teal/30 bg-slate/10"
          const iconBg = member.color === "warm-red" ? "bg-warm-red/20" : "bg-teal/20"
          const iconColor = member.color === "warm-red" ? "text-warm-red" : "text-teal"

          return (
            <Card
              key={index}
              className={`${colorClass} p-6 cursor-pointer hover:scale-[1.02] transition-all ${
                isSelected ? "ring-2 ring-teal" : ""
              } ${member.isLeader ? "md:col-span-2 lg:col-span-1" : ""}`}
              onClick={() => setSelectedMember(isSelected ? null : index)}
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className={`${iconBg} w-14 h-14 rounded-xl flex items-center justify-center`}>
                    <Icon className={`h-7 w-7 ${iconColor}`} />
                  </div>
                  {member.isLeader && (
                    <span className="px-3 py-1 bg-warm-red/20 text-warm-red rounded-lg text-xs font-semibold flex items-center gap-1">
                      <Crown className="h-3 w-3" />
                      Rahbar
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">{member.name}</h3>
                  <p className="text-lg font-semibold text-slate-light">{member.role}</p>
                  <p className="text-sm text-slate-light italic">{member.roleRu}</p>
                </div>

                {isSelected && (
                  <div className="pt-4 border-t border-slate/30 animate-fade-in-up">
                    <p className="text-sm text-slate-light mb-1">Mas'uliyat:</p>
                    <p className="text-base leading-relaxed">{member.responsibilities}</p>
                  </div>
                )}

                <Button variant="ghost" size="sm" className="w-full text-slate-light hover:text-white">
                  {isSelected ? "Yashirish" : "Batafsil"}
                </Button>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
