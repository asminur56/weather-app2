import React, { useState, useCallback } from 'react'
import Header from './components/Header/Header'
import SearchBar from './components/SearchBar/SearchBar'
import WeatherCard from './components/WeatherCard/WeatherCard'
import WeatherDetails from './components/WeatherDetails/WeatherDetails'
import LoadingSpinner from './components/LoadingSpinner/LoadingSpinner'
import ErrorAlert from './components/ErrorAlert/ErrorAlert'
import { useWeather } from './hooks/useWeather'
import './App.css'   // ✅ Correct import (no styles object)

function App() {
  const [searchCity, setSearchCity] = useState('')
  const { weather, loading, error, fetchWeather, clearError } = useWeather()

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
        />

        {error && <ErrorAlert message={error} onClose={clearError} />}

        {loading && <LoadingSpinner />}

        {weather && !loading && (
          <>
            <WeatherCard weather={weather} />
            <WeatherDetails weather={weather} />
          </>
        )}

        {!weather && !loading && !error && searchCity === '' && (
          <div className="emptyState">
            <p>🔍 Search for a city to see the weather forecast</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
