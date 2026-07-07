import { useState, useCallback } from 'react'

export default function useGeolocation() {
  const [locating, setLocating] = useState(false)
  const [error, setError] = useState(null)

  const locate = useCallback(() => {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        setError('Geolocation is not supported by this browser.')
        resolve(null)
        return
      }

      setLocating(true)
      setError(null)

      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocating(false)
          resolve({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          })
        },
        () => {
          setLocating(false)
          setError('Could not access your location.')
          resolve(null)
        },
        { timeout: 8000 }
      )
    })
  }, [])

  return { locate, locating, error }
}
