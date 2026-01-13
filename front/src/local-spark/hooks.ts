import { useState, useEffect } from 'react'

// Simple local KV hook using localStorage for persistence
export function useKV<T>(key: string, initialValue: T) {
  const storageKey = `spark_kv_${key}`
  const [state, setState] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(storageKey)
      return raw ? JSON.parse(raw) as T : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state))
    } catch {
      // ignore
    }
  }, [storageKey, state])

  return [state, setState] as const
}
