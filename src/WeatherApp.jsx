import React, { useState } from 'react'
import SearchBar from './SearchBar'
import styles from './WeatherCards.module.css'

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY

const WeatherApp = () => {
  const [forecast, setForecast] = useState([])
  const [loading, setLoading] = useState(false)

  // Fetch forecast after search
  const handleSearch = async (city) => {
    setLoading(true)
    try {
      // 5-day forecast API
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`
      )
      const data = await res.json()
      if (data && data.list) {
        // Take one forecast per day (e.g., at 12:00)
        const dailyForecast = data.list.filter(f => f.dt_txt.includes('12:00:00')).map(f => ({
          date: new Date(f.dt_txt).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' }),
          temp: Math.round(f.main.temp),
          weather: f.weather[0].main.toLowerCase()
        }))
        setForecast(dailyForecast)
      } else {
        setForecast([])
      }
    } catch (err) {
      console.error(err)
      setForecast([])
    }
    setLoading(false)
  }

  // Helper for weather icons
  const getWeatherIcon = (weather) => {
    switch (weather) {
      case 'clouds': return '/icons/clouds.png'
      case 'clear': return '/icons/clear.png'
      case 'rain': return '/icons/rain.png'
      case 'snow': return '/icons/snow.png'
      case 'thunderstorm': return '/icons/thunderstorm.png'
      case 'drizzle': return '/icons/drizzle.png'
      default: return '/icons/default.png'
    }
  }

  return (
    <div>
      <SearchBar onSearch={handleSearch} loading={loading} />

      {forecast.length > 0 && (
        <div className={styles.cardsContainer}>
          {forecast.map((day, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.date}>{day.date}</div>
              <img src={getWeatherIcon(day.weather)} alt={day.weather} className={styles.icon} />
              <div className={styles.temp}>{day.temp}°C</div>
              <div className={styles.desc}>{day.weather}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default WeatherApp
