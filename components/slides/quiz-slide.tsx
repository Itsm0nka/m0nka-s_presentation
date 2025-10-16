"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Trophy, RotateCcw } from "lucide-react"

interface Question {
  id: number
  question: string
  questionRu: string
  options: [string, string]
  correctIndex: number
  explanation: string
  explanationRu: string
}

const allQuestions: Question[] = [
  {
    id: 1,
    question: "Qaysi so'z to'g'ri yozilgan?",
    questionRu: "Какое слово написано правильно?",
    options: ["salom", "sallom"],
    correctIndex: 0,
    explanation: "To'g'ri yozilishi: salom",
    explanationRu: "Правильное написание: salom",
  },
  {
    id: 2,
    question: "To'g'ri variant qaysi?",
    questionRu: "Какой вариант правильный?",
    options: ["rahmat", "raxmat"],
    correctIndex: 0,
    explanation: "Lotin yozuvida: rahmat",
    explanationRu: "В латинице: rahmat",
  },
  {
    id: 3,
    question: "Qaysi gap to'g'ri?",
    questionRu: "Какое предложение правильное?",
    options: ["Men maktabga boraman", "Men maktabga baraman"],
    correctIndex: 0,
    explanation: "To'g'ri shakl: boraman",
    explanationRu: "Правильная форма: boraman",
  },
  {
    id: 4,
    question: "To'g'ri yozilgan so'z?",
    questionRu: "Правильно написанное слово?",
    options: ["o'quvchi", "uquvchi"],
    correctIndex: 0,
    explanation: "Apostrof bilan: o'quvchi",
    explanationRu: "С апострофом: o'quvchi",
  },
  {
    id: 5,
    question: "Qaysi variant noto'g'ri?",
    questionRu: "Какой вариант неправильный?",
    options: ["kitob", "kitab"],
    correctIndex: 1,
    explanation: "To'g'ri yozilishi: kitob",
    explanationRu: "Правильное написание: kitob",
  },
  {
    id: 6,
    question: "To'g'ri so'z qaysi?",
    questionRu: "Какое слово правильное?",
    options: ["do'st", "dust"],
    correctIndex: 0,
    explanation: "Apostrof kerak: do'st",
    explanationRu: "Нужен апостроф: do'st",
  },
  {
    id: 7,
    question: "Qaysi gap to'g'ri yozilgan?",
    questionRu: "Какое предложение написано правильно?",
    options: ["Bugun havo yaxshi", "Bugun havo yahshi"],
    correctIndex: 0,
    explanation: "To'g'ri: yaxshi (x harfi)",
    explanationRu: "Правильно: yaxshi (буква x)",
  },
  {
    id: 8,
    question: "To'g'ri variant?",
    questionRu: "Правильный вариант?",
    options: ["g'alaba", "galaba"],
    correctIndex: 0,
    explanation: "G' harfi bilan: g'alaba",
    explanationRu: "С буквой g': g'alaba",
  },
  {
    id: 9,
    question: "Qaysi so'z noto'g'ri?",
    questionRu: "Какое слово неправильное?",
    options: ["inson", "insan"],
    correctIndex: 1,
    explanation: "To'g'ri shakl: inson",
    explanationRu: "Правильная форма: inson",
  },
  {
    id: 10,
    question: "To'g'ri yozilgan?",
    questionRu: "Правильно написано?",
    options: ["o'zbek", "uzbak"],
    correctIndex: 0,
    explanation: "Apostrof va e: o'zbek",
    explanationRu: "Апостроф и e: o'zbek",
  },
  {
    id: 11,
    question: "Qaysi variant to'g'ri?",
    questionRu: "Какой вариант правильный?",
    options: ["hayot", "xayot"],
    correctIndex: 0,
    explanation: "H harfi bilan: hayot",
    explanationRu: "С буквой h: hayot",
  },
  {
    id: 12,
    question: "To'g'ri so'z?",
    questionRu: "Правильное слово?",
    options: ["qo'shiq", "qushiq"],
    correctIndex: 0,
    explanation: "Apostrof kerak: qo'shiq",
    explanationRu: "Нужен апостроф: qo'shiq",
  },
  {
    id: 13,
    question: "Qaysi gap to'g'ri?",
    questionRu: "Какое предложение правильное?",
    options: ["Men uyda o'qiyman", "Men uyda uqiyman"],
    correctIndex: 0,
    explanation: "Apostrof bilan: o'qiyman",
    explanationRu: "С апострофом: o'qiyman",
  },
  {
    id: 14,
    question: "To'g'ri variant?",
    questionRu: "Правильный вариант?",
    options: ["bog'", "bug"],
    correctIndex: 0,
    explanation: "G' harfi: bog'",
    explanationRu: "Буква g': bog'",
  },
  {
    id: 15,
    question: "Qaysi so'z to'g'ri?",
    questionRu: "Какое слово правильное?",
    options: ["shahar", "shaxar"],
    correctIndex: 0,
    explanation: "H harfi bilan: shahar",
    explanationRu: "С буквой h: shahar",
  },
]

type GameState = "start" | "playing" | "feedback" | "results"

export default function QuizSlide() {
  const [isVisible, setIsVisible] = useState(false)
  const [gameState, setGameState] = useState<GameState>("start")
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(7)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [isCorrect, setIsCorrect] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const shuffleQuestions = () => {
    const shuffled = [...allQuestions].sort(() => Math.random() - 0.5).slice(0, 10)
    setQuestions(shuffled)
  }

  const startGame = () => {
    shuffleQuestions()
    setGameState("playing")
    setCurrentQuestionIndex(0)
    setScore(0)
    setTimeLeft(7)
    setSelectedAnswer(null)
    setShowConfetti(false)
  }

  const handleAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null) return

    const correct = answerIndex === questions[currentQuestionIndex].correctIndex
    setSelectedAnswer(answerIndex)
    setIsCorrect(correct)
    if (correct) setScore(score + 1)
    setGameState("feedback")

    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1)
        setSelectedAnswer(null)
        setTimeLeft(7)
        setGameState("playing")
      } else {
        setGameState("results")
        if (correct && score + 1 === 10) {
          setShowConfetti(true)
        }
      }
    }, 3000)
  }

  // Timer countdown
  useEffect(() => {
    if (gameState === "playing" && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (gameState === "playing" && timeLeft === 0) {
      handleAnswer(-1) // Time's up, wrong answer
    }
  }, [gameState, timeLeft])

  const currentQuestion = questions[currentQuestionIndex]

  if (gameState === "start") {
    return (
      <div className={`space-y-12 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Trophy className="h-12 w-12 text-teal" />
            <h2 className="text-5xl md:text-6xl font-bold">To'g'ri yoz!</h2>
          </div>
          <p className="text-xl text-slate-light italic">Пиши правильно!</p>
        </div>

        <Card className="max-w-2xl mx-auto bg-slate/10 border-slate/30 p-12 text-center space-y-8">
          <div className="space-y-4">
            <p className="text-2xl md:text-3xl font-semibold">O'yin qoidalari:</p>
            <p className="text-lg text-slate-light italic">Правила игры:</p>
          </div>

          <div className="space-y-4 text-left max-w-md mx-auto">
            <div className="flex items-start gap-3">
              <span className="text-teal text-xl">✓</span>
              <div>
                <p className="text-lg">10 ta savol, har biri uchun 7 soniya</p>
                <p className="text-sm text-slate-light italic">10 вопросов, по 7 секунд на каждый</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-teal text-xl">✓</span>
              <div>
                <p className="text-lg">2 ta javob varianti</p>
                <p className="text-sm text-slate-light italic">2 варианта ответа</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-teal text-xl">✓</span>
              <div>
                <p className="text-lg">To'g'ri javob — yashil, noto'g'ri — qizil</p>
                <p className="text-sm text-slate-light italic">Правильный — зелёный, неправильный — красный</p>
              </div>
            </div>
          </div>

<div >
  <Button
    onClick={startGame}
    className="bg-teal hover:bg-teal/80 text-white text-lg px-8 py-4 rounded-md shadow-md transition-all duration-300 hover:scale-105"
  >
    Boshlash
  </Button>
</div>

        </Card>
      </div>
    )
  }

  if (gameState === "playing" || gameState === "feedback") {
    const feedbackBg = gameState === "feedback" ? (isCorrect ? "bg-green-600" : "bg-red-600") : "bg-navy"

    return (
      <div
        className={`fixed inset-0 z-[100] flex items-center justify-center transition-colors duration-500 ${feedbackBg}`}
      >
        <div className="w-full max-w-4xl mx-auto px-4 space-y-8">
          {/* Progress and Timer */}
          <div className="flex items-center justify-between text-white">
            <div className="text-xl font-semibold">
              Savol {currentQuestionIndex + 1} / {questions.length}
            </div>
            <div className="text-3xl font-bold">{timeLeft}s</div>
          </div>

          {/* Question */}
          <Card className="bg-white/95 text-navy p-8 md:p-12 space-y-6">
            <div className="space-y-2">
              <h3 className="text-3xl md:text-4xl font-bold text-balance">{currentQuestion.question}</h3>
              <p className="text-xl text-slate italic">{currentQuestion.questionRu}</p>
            </div>

            {/* Answer Options */}
            <div className="grid gap-4 mt-8">
              {currentQuestion.options.map((option, index) => (
                <Button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={selectedAnswer !== null}
                  size="lg"
                  className={`text-lg md:text-xl py-3 md:py-4 rounded-md h-auto transition-all ${
                    selectedAnswer === null
                      ? "bg-navy hover:bg-navy/80 text-white"
                      : selectedAnswer === index
                        ? index === currentQuestion.correctIndex
                          ? "bg-green-600 text-white"
                          : "bg-red-600 text-white"
                        : index === currentQuestion.correctIndex
                          ? "bg-green-600 text-white"
                          : "bg-slate/20 text-slate"
                  }`}
                >
                  {option}
                </Button>
              ))}
            </div>

            {/* Explanation (shown during feedback) */}
            {gameState === "feedback" && (
              <div className="mt-8 p-6 bg-navy/10 rounded-lg space-y-2 animate-fade-in-up">
                <p className="text-lg font-semibold flex items-center gap-2">
                  {isCorrect ? "✅ To'g'ri!" : "❌ Noto'g'ri!"}
                </p>
                <p className="text-base">{currentQuestion.explanation}</p>
                <p className="text-sm text-slate italic">{currentQuestion.explanationRu}</p>
              </div>
            )}
          </Card>
        </div>
      </div>
    )
  }

  if (gameState === "results") {
    const isPerfect = score === 10

    return (
      <div className={`space-y-12 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
        {showConfetti && (
          <div className="fixed inset-0 pointer-events-none z-50">
            <div className="confetti-container">
              {[...Array(50)].map((_, i) => (
                <div
                  key={i}
                  className="confetti"
                  style={{
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 3}s`,
                    backgroundColor: ["#0ea5a4", "#da002b", "#fbbf24", "#34d399"][Math.floor(Math.random() * 4)],
                  }}
                />
              ))}
            </div>
          </div>
        )}

        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Trophy className="h-12 w-12 text-teal" />
            <h2 className="text-5xl md:text-6xl font-bold">Natijalar</h2>
          </div>
          <p className="text-xl text-slate-light italic">Результаты</p>
        </div>

        <Card className="max-w-2xl mx-auto bg-slate/10 border-slate/30 p-12 text-center space-y-8">
          <div className="space-y-4">
            <p className="text-6xl md:text-7xl font-bold text-teal">
              {score} / {questions.length}
            </p>
            <p className="text-3xl font-semibold">
              {isPerfect ? "🎉 Ajoyib!" : score >= 7 ? "✅ Yaxshi!" : "💪 Harakat qiling!"}
            </p>
            <p className="text-xl text-slate-light italic">
              {isPerfect ? "Отлично!" : score >= 7 ? "Хорошо!" : "Старайтесь!"}
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between text-lg">
              <span>To'g'ri javoblar:</span>
              <span className="font-bold text-teal">{score}</span>
            </div>
            <div className="flex justify-between text-lg">
              <span>Noto'g'ri javoblar:</span>
              <span className="font-bold text-warm-red">{questions.length - score}</span>
            </div>
            <div className="flex justify-between text-lg">
              <span>Foiz:</span>
              <span className="font-bold">{Math.round((score / questions.length) * 100)}%</span>
            </div>
          </div>

          <Button
            onClick={startGame}
            size="lg"
            className="bg-teal hover:bg-teal/80 text-white text-lg px-6 py-3 rounded-md flex items-center justify-center gap-2"
          >
            <RotateCcw className="h-5 w-5" />
            Qayta o'ynash
          </Button>
        </Card>
      </div>
    )
  }

  return null
}
