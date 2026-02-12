import React from "react"
import "./WeatherDetails.css"

const WeatherDetails = ({ weather }) => {
  if (!weather) return null

  const details = [
    { icon: "💧", label: "Humidity", value: `${weather.main?.humidity}%` },
    { icon: "📉", label: "Pressure", value: `${weather.main?.pressure} hPa` },
    { icon: "🌬", label: "Wind Speed", value: `${weather.wind?.speed} m/s` },
    { icon: "👁", label: "Visibility", value: `${weather.visibility / 1000} km` },
    { icon: "☁", label: "Cloudiness", value: `${weather.clouds?.all}%` },
    { icon: "🌡", label: "Feels Like", value: `${weather.main?.feels_like} °C` },
  ]

  return (
    <div className="weatherDetails">
      <h2 className="detailsTitle">Weather Details</h2>

      <div className="detailsRow">
        {details.map((item, index) => (
          <div key={index} className="detailCard">
            <span className="icon">{item.icon}</span>
            <h4>{item.label}</h4>
            <p>{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default WeatherDetails
