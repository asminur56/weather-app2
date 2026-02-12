import React from 'react'
import styles from './WeatherCard.module.css'

const WeatherCard = ({ weather }) => {
  if (!weather) return null

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.location}>
          <h2>{weather.city}</h2>
          <p>{weather.country}</p>
        </div>
        {weather.flag && (
          <img
            src={weather.flag}
            alt={`Flag of ${weather.country}`}
            className={styles.flag}
            loading="lazy"
          />
        )}
      </div>

      <div className={styles.mainInfo}>
        <div className={styles.tempSection}>
          {weather.icon && (
            <img
              src={`https://openweathermap.org/img/wn/${weather.icon}@4x.png`}
              alt="Weather icon"
              className={styles.weatherIcon}
              loading="lazy"
            />
          )}
          <div className={styles.tempInfo}>
            <span className={styles.temperature}>{weather.temperature}°C</span>
            <span className={styles.feelsLike}>
              Feels like {weather.feels_like}°C
            </span>
          </div>
        </div>
        <p className={styles.description}>{weather.description}</p>
      </div>
    </div>
  )
}

export default WeatherCard