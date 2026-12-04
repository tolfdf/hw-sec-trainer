import type { Progress } from '../types'

const PROGRESS_KEY = 'hwsec-progress'

const defaultProgress: Progress = {
  completedLessons: [],
  streak: 0,
  settings: {
    darkMode: true,
    fontSize: 'medium'
  }
}

export function loadProgress(): Progress {
  try {
    const stored = localStorage.getItem(PROGRESS_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      return { ...defaultProgress, ...parsed }
    }
  } catch (e) {
    console.error('Failed to load progress:', e)
  }
  return { ...defaultProgress }
}

export function saveProgress(progress: Progress): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress))
  } catch (e) {
    console.error('Failed to save progress:', e)
  }
}

export function exportProgress(): string {
  const progress = loadProgress()
  return JSON.stringify(progress, null, 2)
}

export function importProgress(jsonString: string): boolean {
  try {
    const parsed = JSON.parse(jsonString)
    // Basic validation
    if (typeof parsed === 'object' && 'completedLessons' in parsed) {
      saveProgress(parsed)
      return true
    }
    return false
  } catch (e) {
    console.error('Failed to import progress:', e)
    return false
  }
}
