export interface Track {
  id: string
  title: string
  description: string
  icon: string
  lessons: Lesson[]
  status: 'available' | 'coming-soon'
}

export interface Lesson {
  id: number
  title: string
  type: 'python' | 'quiz' | 'flashcard'
  content: string
  // For Python exercises
  starterCode?: string
  tests?: string[]
  hints?: string[]
  solution?: string
  // For quizzes
  questions?: QuizQuestion[]
  // For flashcards
  cards?: Flashcard[]
}

export interface QuizQuestion {
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface Flashcard {
  front: string
  back: string
}

export interface Progress {
  completedLessons: string[]
  lastViewed?: {
    trackId: string
    lessonIndex: number
  }
  streak: number
  lastStudyDate?: string
  settings: {
    darkMode: boolean
    fontSize: 'small' | 'medium' | 'large'
  }
}
