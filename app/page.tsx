"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ChevronLeft, ChevronRight, Play, Pause, Code, FileText } from "lucide-react"
import CoverSlide from "@/components/slides/cover-slide"
import ProblemSlide from "@/components/slides/problem-slide"
import GoalSlide from "@/components/slides/goal-slide"
import SummarySlide from "@/components/slides/summary-slide"
import TasksSlide from "@/components/slides/tasks-slide"
import ChatLogSlide from "@/components/slides/chatlog-slide"
import SkillsSlide from "@/components/slides/skills-slide"
import TimelineSlide from "@/components/slides/timeline-slide"
import ResultsSlide from "@/components/slides/results-slide"
import TeamSlide from "@/components/slides/team-slide"
import TechnicalSlide from "@/components/slides/technical-slide"
import QuizSlide from "@/components/slides/quiz-slide"
import ConclusionSlide from "@/components/slides/conclusion-slide"
import QASlide from "@/components/slides/qa-slide"

export default function PresentationPage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMusicPlaying, setIsMusicPlaying] = useState(false)

  const slides = [
    { component: CoverSlide, title: "Cover" },
    { component: ProblemSlide, title: "Muammo" },
    { component: GoalSlide, title: "Maqsad" },
    { component: SummarySlide, title: "Loyiha haqida" },
    { component: TasksSlide, title: "Topshiriqlar" },
    { component: ChatLogSlide, title: "Chat-log namunasi" },
    { component: SkillsSlide, title: "Rivojlangan ko'nikmalar" },
    { component: TimelineSlide, title: "Bosqichlar" },
    { component: ResultsSlide, title: "Natijalar" },
    { component: TeamSlide, title: "Jamoa" },
    { component: TechnicalSlide, title: "Texnik qism" },
    { component: QuizSlide, title: "To'g'ri yoz!" },
    { component: ConclusionSlide, title: "Xulosa" },
    { component: QASlide, title: "Savol-javob" },
  ]

  const totalSlides = slides.length
  const progress = ((currentSlide + 1) / totalSlides) * 100

  const nextSlide = () => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(currentSlide + 1)
    }
  }

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1)
    }
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  // Auto-play functionality
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentSlide((prev) => {
          if (prev < totalSlides - 1) {
            return prev + 1
          } else {
            setIsPlaying(false)
            return prev
          }
        })
      }, 5000) // 5 seconds per slide
    }
    return () => clearInterval(interval)
  }, [isPlaying, totalSlides])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextSlide()
      if (e.key === "ArrowLeft") prevSlide()
      if (e.key === " ") {
        e.preventDefault()
        setIsPlaying(!isPlaying)
      }
    }
    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [currentSlide, isPlaying])

  const CurrentSlideComponent = slides[currentSlide].component

  const handleDownloadPDF = () => {
    alert("PDF yuklab olish funksiyasi. Haqiqiy ilovada PDF yaratiladi.")
  }

  const handleDownloadCode = () => {
    alert("React komponent kodini yuklab olish. Haqiqiy ilovada ZIP fayl yuklanadi.")
  }

  return (
    <div className="min-h-screen bg-navy text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-navy/95 backdrop-blur-sm border-b border-slate/20">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-bold">Chat-log Loyihasi</h1>
            <span className="text-sm text-slate">
              {currentSlide + 1} / {totalSlides}
            </span>
          </div>

  
        </div>

        {/* Progress Bar */}
        <Progress value={progress} className="h-1 rounded-none" />
      </header>

      {/* Main Slide Area */}
      <main className="pt-20 pb-24 min-h-screen flex items-center justify-center bg-pattern">
        <div className="w-full max-w-[1400px] mx-auto px-4">
          <CurrentSlideComponent />
        </div>
      </main>

      {/* Navigation Footer */}
      <footer className="fixed bottom-0 left-0 right-0 z-50 bg-navy/95 backdrop-blur-sm border-t border-slate/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className="border-slate text-white hover:bg-slate/20 bg-transparent"
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Oldingi
            </Button>

            {/* Slide Dots */}
            <div className="flex items-center gap-2 overflow-x-auto max-w-md">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentSlide ? "w-8 bg-teal" : "w-2 bg-slate hover:bg-slate-light"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              onClick={nextSlide}
              disabled={currentSlide === totalSlides - 1}
              className="border-slate text-white hover:bg-slate/20 bg-transparent"
            >
              Keyingi
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </div>
      </footer>
    </div>
  )
}
