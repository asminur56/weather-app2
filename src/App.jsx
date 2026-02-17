import React, { useState, useCallback, useEffect } from 'react'
import Header from './components/Header/Header'
import SearchBar from './components/SearchBar/SearchBar'
import WeatherCard from './components/WeatherCard/WeatherCard'
import WeatherDetails from './components/WeatherDetails/WeatherDetails'
import LoadingSpinner from './components/LoadingSpinner/LoadingSpinner'
import ErrorAlert from './components/ErrorAlert/ErrorAlert'
import ForecastCards from './components/ForecastCards/ForecastCards'
import { useWeather } from './hooks/useWeather'
import './App.css'

function App() {
  const [searchCity, setSearchCity] = useState('')
  const [darkMode, setDarkMode] = useState(false)

  const { weather, forecast, loading, error, fetchWeather, clearError } = useWeather()

  // ✅ Load saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('darkMode')
    if (savedTheme === 'true') {
      setDarkMode(true)
      document.body.classList.add('dark')
    }
  }, [])

  // ✅ Toggle theme
  const toggleDarkMode = () => {
    const next = !darkMode
    setDarkMode(next)
    localStorage.setItem('darkMode', next)

    if (next) {
      document.body.classList.add('dark')
    } else {
      document.body.classList.remove('dark')
    }
  }

  const handleSearch = useCallback(async (city) => {
    setSearchCity(city)
    await fetchWeather(city)
  }, [fetchWeather])

  const handleClear = useCallback(() => {
    setSearchCity('')
    clearError()
  }, [clearError])

  return (
    <div className="appContainer">
      <Header />

      <main className="mainContent">
        <SearchBar 
          onSearch={handleSearch} 
          loading={loading}
          onClear={handleClear}
          toggleDarkMode={toggleDarkMode}
          darkMode={darkMode}
        />

        {error && <ErrorAlert message={error} onClose={clearError} />}
        {loading && <LoadingSpinner />}

        {weather && !loading && (
          <>
            <WeatherDetails weather={weather} />
            <WeatherCard weather={weather} />
           <ForecastCards forecast={forecast} darkMode={darkMode} />

          </>
        )}
      </main>
    </div>
  )
}

export default App
