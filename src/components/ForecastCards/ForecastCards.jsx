import React from "react";
import styles from "./ForecastCards.module.css";

const ForecastCards = ({ forecast, darkMode }) => {
  if (!forecast || forecast.length === 0) {
    return <p className={styles.noData}>No forecast data available.</p>;
  }

  return (
    <div className={styles.container}>
      {forecast.map((day, index) => (
        <div
          key={index}
          className={`${styles.card} ${darkMode ? styles.dark : ""}`}
        >
          <h4>{day.date}</h4>

          <img
            src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
            alt={day.description}
          />

         <p
  className={`${styles.temp} ${
    day.temp <= 15
      ? styles.cold
      : day.temp <= 30
      ? styles.warm
      : styles.hot
  }`}
>
  {Math.round(day.temp)}°C
</p>


          <p className={styles.desc}>
            {day.description}
          </p>
        </div>
      ))}
    </div>
  );
};

export default ForecastCards;
