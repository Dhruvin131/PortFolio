import { useCallback, useEffect, useState } from 'react'

export function useLocalStorageState<T>(key: string, initialValue: T) {
  const [state, setState] = useState<T>(() => {
    try {
      const saved = window.localStorage.getItem(key)
      if (saved !== null) {
        return JSON.parse(saved) as T
      }
    } catch {
      // Ignore storage read errors and fall back to initial sample state
    }
    return initialValue
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(state))
    } catch {
      // Ignore storage quota errors
    }
  }, [key, state])

  const reset = useCallback(() => {
    try {
      window.localStorage.removeItem(key)
    } catch {
      // Ignore storage removal errors
    }
    setState(initialValue)
  }, [key, initialValue])

  return [state, setState, reset] as const
}
