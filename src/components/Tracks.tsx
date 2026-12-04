import { tracks } from '../data/tracks'
import type { Progress } from '../types'

interface TracksProps {
  progress: Progress
  onLessonClick: (trackId: string, lessonIndex: number) => void
}

export default function Tracks({ progress, onLessonClick }: TracksProps) {
  const calculateProgress = (trackId: string, lessonCount: number): number => {
    const completed = progress.completedLessons.filter(id => id.startsWith(trackId)).length
    return lessonCount > 0 ? (completed / lessonCount) * 100 : 0
  }

  return (
    <div className="p-4 pb-20 md:pb-4">
      <h2 className="text-2xl font-bold mb-2">Learning Tracks</h2>
      <p className="text-dark-muted mb-6">Choose a track to start learning</p>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tracks.map(track => (
          <TrackCard
            key={track.id}
            track={track}
            progress={calculateProgress(track.id, track.lessons.length)}
            onLessonClick={onLessonClick}
          />
        ))}
      </div>
    </div>
  )
}

function TrackCard({ track, progress, onLessonClick }: {
  track: any
  progress: number
  onLessonClick: (trackId: string, lessonIndex: number) => void
}) {
  const isComingSoon = track.status === 'coming-soon'

  return (
    <div
      className={`bg-dark-surface rounded-xl p-4 border-2 transition-all ${
        isComingSoon
          ? 'border-dark-accent opacity-60'
          : 'border-dark-accent hover:border-blue-500 cursor-pointer'
      }`}
      onClick={() => !isComingSoon && track.lessons.length > 0 && onLessonClick(track.id, 0)}
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-4xl">{track.icon}</span>
        {isComingSoon && (
          <span className="text-xs bg-dark-accent px-2 py-1 rounded-full">Coming Soon</span>
        )}
      </div>

      <h3 className="text-lg font-semibold mb-2">{track.title}</h3>
      <p className="text-sm text-dark-muted mb-4">{track.description}</p>

      {!isComingSoon && track.lessons.length > 0 && (
        <>
          <div className="mb-3">
            <div className="flex justify-between text-sm mb-1">
              <span>Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-2 bg-dark-accent rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          <p className="text-sm text-dark-muted">{track.lessons.length} lessons</p>
        </>
      )}
    </div>
  )
}
