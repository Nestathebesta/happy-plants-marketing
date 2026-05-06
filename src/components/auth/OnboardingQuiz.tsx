'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { ChevronRight, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

const STEPS = [
  {
    id: 1,
    question: "What best describes you?",
    subtitle: "Help us personalize your discovery feed.",
    options: [
      { value: 'vegan', label: '🌱 I\'m vegan', desc: 'Born and raised plant-based' },
      { value: 'transitioning', label: '🥗 Transitioning', desc: 'Working toward a fully plant-based life' },
      { value: 'curious', label: '🤔 Vegan-curious', desc: 'Exploring and open to it' },
      { value: 'vegetarian', label: '🥦 Vegetarian', desc: 'No meat, but not fully vegan yet' },
    ],
  },
  {
    id: 2,
    question: "What are you most interested in?",
    subtitle: "Select all that apply.",
    multi: true,
    options: [
      { value: 'restaurant', label: '🍽️ Restaurants', desc: 'Find great plant-based food' },
      { value: 'beauty', label: '✨ Beauty', desc: 'Cruelty-free skincare & cosmetics' },
      { value: 'clothing', label: '👗 Fashion', desc: 'Vegan leather & sustainable clothing' },
      { value: 'grocery', label: '🛒 Grocery', desc: 'Stock up on vegan staples' },
    ],
  },
  {
    id: 3,
    question: "Which cities are you in?",
    subtitle: "We'll show you the best local options first.",
    options: [
      { value: 'austin', label: '🤠 Austin, TX', desc: 'The live music & vegan capital' },
      { value: 'chicago', label: '🌆 Chicago, IL', desc: 'Deep dish reimagined, plant-based' },
      { value: 'los_angeles', label: '🌴 Los Angeles, CA', desc: 'The vegan mecca of the west' },
      { value: 'other', label: '📍 Other', desc: 'Coming to more cities soon!' },
    ],
  },
]

interface OnboardingQuizProps {
  userId: string
  onComplete?: () => void
}

export function OnboardingQuiz({ userId, onComplete }: OnboardingQuizProps) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string | string[]>>({})
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()
  const currentStep = STEPS[step]

  const toggleAnswer = (value: string) => {
    if (currentStep.multi) {
      const current = (answers[currentStep.id] as string[] | undefined) || []
      setAnswers({
        ...answers,
        [currentStep.id]: current.includes(value)
          ? current.filter((v) => v !== value)
          : [...current, value],
      })
    } else {
      setAnswers({ ...answers, [currentStep.id]: value })
    }
  }

  const isSelected = (value: string) => {
    const ans = answers[currentStep.id]
    if (Array.isArray(ans)) return ans.includes(value)
    return ans === value
  }

  const canAdvance = () => {
    const ans = answers[currentStep.id]
    if (Array.isArray(ans)) return ans.length > 0
    return !!ans
  }

  const handleNext = async () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1)
    } else {
      // Complete onboarding
      setLoading(true)
      await supabase
        .from('users')
        .update({
          onboarding_completed: true,
          onboarding_preferences: answers,
        })
        .eq('id', userId)
      setLoading(false)
      onComplete?.()
      router.push('/explore')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-50 to-white flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        {/* Progress */}
        <div className="flex gap-2 mb-8">
          {STEPS.map((s, i) => (
            <div
              key={s.id}
              className={cn(
                'flex-1 h-1.5 rounded-full transition-colors',
                i <= step ? 'bg-brand-500' : 'bg-gray-200'
              )}
            />
          ))}
        </div>

        <div className="mb-2 text-sm text-gray-400 font-medium">
          Step {step + 1} of {STEPS.length}
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-1">{currentStep.question}</h2>
        <p className="text-gray-500 mb-8">{currentStep.subtitle}</p>

        <div className="space-y-3">
          {currentStep.options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => toggleAnswer(opt.value)}
              className={cn(
                'w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all',
                isSelected(opt.value)
                  ? 'border-brand-500 bg-brand-50 shadow-sm'
                  : 'border-gray-200 bg-white hover:border-brand-200 hover:bg-gray-50'
              )}
            >
              <div>
                <div className="font-semibold text-gray-900 text-sm">{opt.label}</div>
                <div className="text-xs text-gray-500 mt-0.5">{opt.desc}</div>
              </div>
              {isSelected(opt.value) && (
                <div className="ml-auto w-5 h-5 rounded-full bg-brand-500 flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </button>
          ))}
        </div>

        <div className="mt-8 flex justify-between items-center">
          <button
            onClick={() => step > 0 ? setStep(step - 1) : undefined}
            className={cn('text-sm text-gray-400 hover:text-gray-600 transition-colors', step === 0 && 'invisible')}
          >
            Back
          </button>
          <button
            onClick={handleNext}
            disabled={!canAdvance() || loading}
            className="btn-primary flex items-center gap-2 px-6 py-2.5"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
            {step < STEPS.length - 1 ? 'Continue' : 'Finish & Explore'}
            {!loading && <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  )
}
