import { useState } from 'react'
import type { Progress } from '../types'
import { exportProgress, importProgress } from '../utils/progress'

interface SettingsProps {
  progress: Progress
  onProgressChange: (progress: Progress) => void
  onBack: () => void
}

export default function Settings({ progress, onProgressChange, onBack }: SettingsProps) {
  const [importText, setImportText] = useState('')

  const handleExport = () => {
    const exported = exportProgress()
    const blob = new Blob([exported], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'hwsec-progress.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = () => {
    if (importProgress(importText)) {
      onProgressChange({ ...progress, ...JSON.parse(importText) })
      setImportText('')
      alert('Progress imported successfully!')
    } else {
      alert('Invalid progress data')
    }
  }

  const handleFontSizeChange = (size: 'small' | 'medium' | 'large') => {
    onProgressChange({
      ...progress,
      settings: { ...progress.settings, fontSize: size }
    })
  }

  return (
    <div className="p-4 pb-20 md:pb-4">
      <button
        onClick={onBack}
        className="mb-4 text-blue-400 flex items-center gap-2"
      >
        ← Back to Tracks
      </button>

      <h1 className="text-2xl font-bold mb-6">Settings</h1>

      <div className="space-y-6">
        {/* Font Size */}
        <div className="bg-dark-surface rounded-lg p-4">
          <h3 className="font-semibold mb-3">Font Size</h3>
          <div className="flex gap-2">
            {(['small', 'medium', 'large'] as const).map(size => (
              <button
                key={size}
                onClick={() => handleFontSizeChange(size)}
                className={`flex-1 py-2 px-4 rounded-lg transition-colors ${
                  progress.settings.fontSize === size
                    ? 'bg-blue-600'
                    : 'bg-dark-accent hover:bg-dark-surface'
                }`}
              >
                {size.charAt(0).toUpperCase() + size.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Export Progress */}
        <div className="bg-dark-surface rounded-lg p-4">
          <h3 className="font-semibold mb-3">Export Progress</h3>
          <p className="text-sm text-dark-muted mb-3">
            Download your progress as a JSON file for backup.
          </p>
          <button
            onClick={handleExport}
            className="w-full bg-dark-accent hover:bg-dark-surface py-3 px-4 rounded-lg transition-colors"
          >
            Export Progress
          </button>
        </div>

        {/* Import Progress */}
        <div className="bg-dark-surface rounded-lg p-4">
          <h3 className="font-semibold mb-3">Import Progress</h3>
          <p className="text-sm text-dark-muted mb-3">
            Paste your exported progress JSON here to restore.
          </p>
          <textarea
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder='{"completedLessons": [...], ...}'
            className="w-full h-32 bg-dark-bg border border-dark-accent rounded-lg p-3 text-sm mb-3"
          />
          <button
            onClick={handleImport}
            className="w-full bg-dark-accent hover:bg-dark-surface py-3 px-4 rounded-lg transition-colors"
          >
            Import Progress
          </button>
        </div>

        {/* Stats */}
        <div className="bg-dark-surface rounded-lg p-4">
          <h3 className="font-semibold mb-3">Your Stats</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-dark-muted">Completed Lessons:</span>
              <span>{progress.completedLessons.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-dark-muted">Current Streak:</span>
              <span>{progress.streak} days</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
