import apiClient from './apiClient'

const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

export const getWeatherByCity = async (cityName) => {
  if (!API_KEY) {
    throw new Error('Weather API key is not configured')
  }

  try {
    const response = await apiClient.get(BASE_URL, {
      params: {
        q: cityName,
        appid: API_KEY,
        units: 'metric',
      },
    })

    return {
      city: response.data.name,
      country: response.data.sys.country,
      temperature: Math.round(response.data.main.temp),
      feels_like: Math.round(response.data.main.feels_like),
      humidity: response.data.main.humidity,
      pressure: response.data.main.pressure,
      wind_speed: response.data.wind.speed,
      visibility: response.data.visibility,
      clouds: response.data.clouds.all,
      description: response.data.weather[0].description,
      icon: response.data.weather[0].icon,
      uvi: response.data.main.temp_max,
    }
  } catch (error) {
    if (error.message.includes('404')) {
      throw new Error('City not found. Please check the spelling and try again.')
    }
    throw error
  }
}