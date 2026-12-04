import { getTrackById } from '../data/tracks'
import type { Progress } from '../types'

interface LessonProps {
  trackId: string
  lessonIndex: number
  progress: Progress
  onComplete: () => void
  onBack: () => void
}

export default function Lesson({ trackId, lessonIndex, progress, onComplete, onBack }: LessonProps) {
  const track = getTrackById(trackId)
  const lesson = track?.lessons[lessonIndex]

  if (!lesson) {
    return (
      <div className="p-4">
        <button onClick={onBack} className="mb-4 text-blue-400">← Back to Tracks</button>
        <p>Lesson not found</p>
      </div>
    )
  }

  const isCompleted = progress.completedLessons.includes(`${trackId}-${lessonIndex}`)

  return (
    <div className="p-4 pb-20 md:pb-4">
      <button
        onClick={onBack}
        className="mb-4 text-blue-400 flex items-center gap-2"
      >
        ← Back to Tracks
      </button>

      <div className="mb-4">
        <span className="text-sm text-dark-muted">
          {track?.title} • Lesson {lessonIndex + 1} of {track?.lessons.length}
        </span>
      </div>

      <h1 className="text-2xl font-bold mb-4">{lesson.title}</h1>

      {isCompleted && (
        <div className="bg-green-900/30 border border-green-500 rounded-lg p-3 mb-4">
          <span className="text-green-400">✓ Completed</span>
        </div>
      )}

      <div className="prose prose-invert max-w-none mb-6">
        <pre className="bg-dark-accent p-4 rounded-lg overflow-x-auto whitespace-pre-wrap">
          {lesson.content}
        </pre>
      </div>

      {lesson.type === 'python' && (
        <div className="bg-dark-surface rounded-lg p-4 mb-4">
          <h3 className="font-semibold mb-2">Python Exercise</h3>
          <p className="text-sm text-dark-muted mb-4">
            Code editor coming in Milestone 2. For now, this is a placeholder.
          </p>
          {lesson.hints && lesson.hints.length > 0 && (
            <details className="mb-4">
              <summary className="cursor-pointer text-blue-400">Show Hints</summary>
              <ul className="mt-2 list-disc list-inside text-sm">
                {lesson.hints.map((hint, i) => (
                  <li key={i}>{hint}</li>
                ))}
              </ul>
            </details>
          )}
          {lesson.solution && (
            <details>
              <summary className="cursor-pointer text-blue-400">Show Solution</summary>
              <pre className="mt-2 bg-dark-accent p-3 rounded text-sm overflow-x-auto">
                {lesson.solution}
              </pre>
            </details>
          )}
        </div>
      )}

      {lesson.type === 'quiz' && (
        <div className="bg-dark-surface rounded-lg p-4 mb-4">
          <h3 className="font-semibold mb-2">Quiz</h3>
          <p className="text-sm text-dark-muted">Quiz interface coming in Milestone 6.</p>
        </div>
      )}

      {lesson.type === 'flashcard' && (
        <div className="bg-dark-surface rounded-lg p-4 mb-4">
          <h3 className="font-semibold mb-2">Flashcards</h3>
          <p className="text-sm text-dark-muted">Flashcard interface coming in Milestone 6.</p>
        </div>
      )}

      <div className="flex gap-4">
        {!isCompleted && (
          <button
            onClick={onComplete}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors"
          >
            Mark as Complete
          </button>
        )}
        {lessonIndex < (track?.lessons.length || 0) - 1 && (
          <button
            onClick={() => {/* Navigate to next lesson */}}
            className="flex-1 bg-dark-accent hover:bg-dark-surface border border-dark-accent font-medium py-3 px-6 rounded-lg transition-colors"
          >
            Next Lesson →
          </button>
        )}
      </div>
    </div>
  )
}
