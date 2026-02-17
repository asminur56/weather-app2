import React, { useState, useRef, useEffect } from 'react'
import styles from './SearchBar.module.css'

const cities = [
  "Mumbai", "Delhi", "London", "New York",
  "Tokyo", "Dubai", "Paris", "Sydney",
  "Ahmedabad", "Bangalore", "Chennai"
]

const SearchBar = ({
  onSearch,
  loading,
  toggleDarkMode = () => {},
  darkMode = false
}) => {

  const [input, setInput] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const containerRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    onSearch(input)
    setSuggestions([])
  }

  const handleChange = (e) => {
    const value = e.target.value
    setInput(value)

    if (value.length > 0) {
      const filtered = cities.filter(city =>
        city.toLowerCase().includes(value.toLowerCase())
      )
      setSuggestions(filtered)
    } else {
      setSuggestions([])
    }
  }

  const handleSuggestionClick = (city) => {
    setInput(city)
    setSuggestions([])
    onSearch(city)
  }

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setSuggestions([])
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  return (
    <div ref={containerRef} className={styles.searchContainer}>

      {/* 🌙 THEME BUTTON */}
      <button onClick={toggleDarkMode} className={styles.themeToggle}>
        <span className={styles.icon}>
          {darkMode ? "☀" : "🌙"}
        </span>
        {darkMode ? " Light Mode" : " Dark Mode"}
      </button>

      <form className={styles.searchForm} onSubmit={handleSubmit}>
        <div className={styles.inputWrapper}>
          <input
            type="text"
            value={input}
            onChange={handleChange}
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

          {/* ✅ Suggestions Dropdown */}
          {suggestions.length > 0 && (
            <ul className={styles.suggestionsList}>
              {suggestions.map((city, index) => (
                <li
                  key={index}
                  onClick={() => handleSuggestionClick(city)}
                >
                  {city}
                </li>
              ))}
            </ul>
          )}

        </div>
      </form>
    </div>
  )
}

export default SearchBar
