import { useState, useCallback } from "react"

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY

export const useWeather = () => {
  const [weather, setWeather] = useState(null)
  const [forecast, setForecast] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchWeather = useCallback(async (city) => {
    try {
      setLoading(true)
      setError(null)

      // 🔵 Current Weather
      const currentRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      )
      const currentData = await currentRes.json()

      // 🟣 Forecast
      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`
      )
      const forecastData = await forecastRes.json()

      if (currentData.cod !== 200) {
        throw new Error(currentData.message)
      }

      setWeather(currentData)

      const dailyForecast = forecastData.list
        .filter(item => item.dt_txt.includes("12:00:00"))
        .map(item => ({
          date: new Date(item.dt_txt).toLocaleDateString("en-US", {
            weekday: "short"
          }),
          temp: Math.round(item.main.temp),
          icon: item.weather[0].icon
        }))

      setForecast(dailyForecast)

    } catch (err) {
      setError(err.message)
      setWeather(null)
      setForecast([])
    } finally {
      setLoading(false)
    }
  }, [])

  const clearError = () => setError(null)

  return { weather, forecast, loading, error, fetchWeather, clearError }
}
