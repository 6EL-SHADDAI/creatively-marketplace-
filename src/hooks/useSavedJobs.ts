'use client'
import { useLocalStorage } from './useLocalStorage'

export function useSavedJobs() {
  const [savedIds, setSavedIds] = useLocalStorage<number[]>('creatively_saved_jobs', [])

  const toggleSave = (id: number) =>
    setSavedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    )

  const isSaved = (id: number) => savedIds.includes(id)

  return { savedIds, toggleSave, isSaved }
}
