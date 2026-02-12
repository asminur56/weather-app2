import React, { useState, useEffect, useRef } from 'react'
import styles from './SearchBar.module.css'

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY

const SearchBar = ({ onSearch, loading, onClear }) => {
  const [input, setInput] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [recentSearches, setRecentSearches] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [deletingCity, setDeletingCity] = useState(null)


  const containerRef = useRef(null)

  // ✅ Load saved settings
  useEffect(() => {
    const savedTheme = localStorage.getItem('darkMode')
    const savedRecent = localStorage.getItem('recentSearches')

    if (savedTheme === 'true') {
      setDarkMode(true)
    }

    if (savedRecent) {
      setRecentSearches(JSON.parse(savedRecent))
    }
  }, [])

  // ✅ Hide suggestions on scroll
  useEffect(() => {
    const handleScroll = () => setShowSuggestions(false)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // ✅ Hide suggestions on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setShowSuggestions(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // 🔥 Fetch suggestions
useEffect(() => {
  if (input.length < 2) {
    setSuggestions([])
    setShowSuggestions(false) // 👈 add this
    return
  }

  const timer = setTimeout(() => {
    fetch(
      `https://api.openweathermap.org/geo/1.0/direct?q=${input}&limit=5&appid=${API_KEY}`
    )
      .then(res => res.json())
      .then(data => {
        setSuggestions(data)
        setShowSuggestions(true)
      })
      .catch(err => console.error(err))
  }, 400)

  return () => clearTimeout(timer)
}, [input])

  const saveRecent = (city) => {
    const updated = [city, ...recentSearches.filter(c => c !== city)].slice(0, 5)
    setRecentSearches(updated)
    localStorage.setItem('recentSearches', JSON.stringify(updated))
  }

  const deleteRecent = (cityToDelete) => {
  setDeletingCity(cityToDelete)

  setTimeout(() => {
    const updated = recentSearches.filter(
      (city) => city !== cityToDelete
    )
    setRecentSearches(updated)
    localStorage.setItem('recentSearches', JSON.stringify(updated))
    setDeletingCity(null)
  }, 300) // match CSS animation duration
}



  const handleSelect = (city) => {
    const cityName = city.name
    setInput(cityName)
    onSearch(cityName)
    saveRecent(cityName)
    setShowSuggestions(false) // ✅ hide immediately
  }

  const handleSubmit = (e) => {
  e.preventDefault()

  if (input.trim()) {
    const cityName = input.trim()

    onSearch(cityName)
    saveRecent(cityName)

    setShowSuggestions(false)
    setSuggestions([]) // important
  }
}


  const toggleDarkMode = () => {
    const newMode = !darkMode
    setDarkMode(newMode)
    localStorage.setItem('darkMode', newMode)
  }

  return (
    <div
      ref={containerRef}
      className={`${styles.searchContainer} ${darkMode ? styles.dark : ''}`}
    >

      <button onClick={toggleDarkMode} className={styles.themeToggle}>
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      <form className={styles.searchForm} onSubmit={handleSubmit}>
        <div className={styles.inputWrapper}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
            placeholder="Search city..."
            className={styles.input}
            disabled={loading}
          />

          <button
            type="submit"
            className={styles.searchBtn}
            disabled={loading}
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
      </form>

      {showSuggestions && suggestions.length > 0 && (
        <ul className={styles.suggestionsList}>
          {suggestions.map((city, index) => (
            <li
              key={index}
              className={styles.suggestionItem}
              onClick={() => handleSelect(city)}
            >
              {city.name}
              {city.state ? `, ${city.state}` : ''}, {city.country}
            </li>
          ))}
        </ul>
      )}

      {recentSearches.length > 0 && (
  <div className={styles.recentBox}>
    <h4>Recent Searches</h4>
    <div className={styles.recentList}>
      {recentSearches.map((city, index) => (
  <div
    key={index}
    className={`${styles.recentItem} ${
      deletingCity === city ? styles.fadeOut : ''
    }`}
  >
    <span onClick={() => handleSelect({ name: city })}>
      {city}
    </span>

    <button
      className={styles.deleteBtn}
      onClick={() => deleteRecent(city)}
    >
      ×
    </button>
  </div>
))}

    </div>
  </div>
)}

    </div>
  )
}

export default SearchBar
