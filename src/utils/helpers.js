export const formatTemperature = (temp) => {
  return `${Math.round(temp)}°C`
}

export const formatWindSpeed = (speed) => {
  return `${speed.toFixed(1)} m/s`
}

export const capitalizeDescription = (description) => {
  return description
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export const getWeatherEmoji = (description) => {
  const desc = description.toLowerCase()
  if (desc.includes('rain')) return '🌧️'
  if (desc.includes('cloud')) return '☁️'
  if (desc.includes('clear') || desc.includes('sunny')) return '☀️'
  if (desc.includes('snow')) return '❄️'
  if (desc.includes('thunder')) return '⛈️'
  if (desc.includes('mist') || desc.includes('fog')) return '🌫️'
  return '🌤️'
}