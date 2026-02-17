import React from "react"
import styles from "./WeatherCard.module.css"

const WeatherCard = ({ weather }) => {
  if (!weather) return null

  return (
    <div className={styles.card}>
      {/* Location */}
      <div className={styles.header}>
        <div className={styles.location}>
          <h2>{weather.name}</h2>
          <p>{weather.sys.country}</p>
        </div>
      </div>

      {/* Main Weather Info */}
      <div className={styles.mainInfo}>
        <div className={styles.tempSection}>
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
            alt="Weather icon"
            className={styles.weatherIcon}
            loading="lazy"
          />

          <div className={styles.tempInfo}>
            <span className={styles.temperature}>
              {Math.round(weather.main.temp)}°C
            </span>

            <span className={styles.feelsLike}>
              Feels like {Math.round(weather.main.feels_like)}°C
            </span>
          </div>
        </div>

        <p className={styles.description}>
        {weather.weather[0].description.charAt(0).toUpperCase() +
  weather.weather[0].description.slice(1)}
        </p>
      </div>
    </div>
  )
}

export default WeatherCard
