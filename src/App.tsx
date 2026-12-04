import { useState, useEffect } from 'react'
import Tracks from './components/Tracks'
import Lesson from './components/Lesson'
import Settings from './components/Settings'
import Portfolio from './components/Portfolio'
import { loadProgress, saveProgress } from './utils/progress'

type View = 'tracks' | 'lesson' | 'settings' | 'portfolio'

export default function App() {
  const [currentView, setCurrentView] = useState<View>('tracks')
  const [selectedTrack, setSelectedTrack] = useState<string | null>(null)
  const [selectedLesson, setSelectedLesson] = useState<number | null>(null)
  const [progress, setProgress] = useState(loadProgress())

  // Auto-save progress when it changes
  useEffect(() => {
    saveProgress(progress)
  }, [progress])

  const handleLessonClick = (trackId: string, lessonIndex: number) => {
    setSelectedTrack(trackId)
    setSelectedLesson(lessonIndex)
    setCurrentView('lesson')
  }

  const handleLessonComplete = (trackId: string, lessonIndex: number) => {
    setProgress(prev => ({
      ...prev,
      completedLessons: [...(prev.completedLessons || []), `${trackId}-${lessonIndex}`],
      lastViewed: { trackId, lessonIndex }
    }))
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-dark-surface border-b border-dark-accent p-4 sticky top-0 z-10">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">HW-Sec Trainer</h1>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentView('settings')}
              className="p-2 rounded-lg hover:bg-dark-accent transition-colors"
              aria-label="Settings"
            >
              ⚙️
            </button>
            <button
              onClick={() => setCurrentView('portfolio')}
              className="p-2 rounded-lg hover:bg-dark-accent transition-colors"
              aria-label="Portfolio"
            >
              📁
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        {currentView === 'tracks' && (
          <Tracks
            progress={progress}
            onLessonClick={handleLessonClick}
          />
        )}
        {currentView === 'lesson' && selectedTrack && selectedLesson !== null && (
          <Lesson
            trackId={selectedTrack}
            lessonIndex={selectedLesson}
            progress={progress}
            onComplete={() => handleLessonComplete(selectedTrack, selectedLesson)}
            onBack={() => setCurrentView('tracks')}
          />
        )}
        {currentView === 'settings' && (
          <Settings
            progress={progress}
            onProgressChange={setProgress}
            onBack={() => setCurrentView('tracks')}
          />
        )}
        {currentView === 'portfolio' && (
          <Portfolio onBack={() => setCurrentView('tracks')} />
        )}
      </main>

      {/* Bottom navigation for mobile */}
      <nav className="bg-dark-surface border-t border-dark-accent p-2 sticky bottom-0 z-10 md:hidden">
        <div className="flex justify-around">
          <button
            onClick={() => setCurrentView('tracks')}
            className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
              currentView === 'tracks' ? 'bg-dark-accent' : 'hover:bg-dark-accent'
            }`}
          >
            <span className="text-xl">📚</span>
            <span className="text-xs mt-1">Tracks</span>
          </button>
          <button
            onClick={() => setCurrentView('portfolio')}
            className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
              currentView === 'portfolio' ? 'bg-dark-accent' : 'hover:bg-dark-accent'
            }`}
          >
            <span className="text-xl">📁</span>
            <span className="text-xs mt-1">Portfolio</span>
          </button>
          <button
            onClick={() => setCurrentView('settings')}
            className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
              currentView === 'settings' ? 'bg-dark-accent' : 'hover:bg-dark-accent'
            }`}
          >
            <span className="text-xl">⚙️</span>
            <span className="text-xs mt-1">Settings</span>
          </button>
        </div>
      </nav>
    </div>
  )
}
