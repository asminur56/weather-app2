import { useState, useCallback } from "react"

export const useWeather = () => {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY

  const fetchWeather = useCallback(async (city) => {
    if (!API_KEY) {
      setError("Weather API key is not configured")
      return
    }

    try {
      setLoading(true)
      setError(null)

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      )

      if (!response.ok) {
        throw new Error("City not found")
      }

      const data = await response.json()

      setWeather(data)
    } catch (err) {
      setError(err.message)
      setWeather(null)
    } finally {
      setLoading(false)
    }
  }, [API_KEY])

  const clearError = () => {
    setError(null)
  }

  return {
    weather,
    loading,
    error,
    fetchWeather,
    clearError,
  }
}
