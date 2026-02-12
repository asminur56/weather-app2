import React from 'react'
import styles from './Header.module.css'

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <span className={styles.icon}>🌤️</span>
          <h1>Weather App</h1>
        </div>
        <p className={styles.subtitle}>Global Weather Forecast</p>
      </div>
    </header>
  )
}

export default Header