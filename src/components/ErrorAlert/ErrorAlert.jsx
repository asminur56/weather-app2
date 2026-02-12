import React from 'react'
import styles from './ErrorAlert.module.css'

const ErrorAlert = ({ message, onClose }) => {
  return (
    <div className={styles.alert}>
      <div className={styles.content}>
        <span className={styles.icon}>⚠️</span>
        <p className={styles.message}>{message}</p>
      </div>
      <button className={styles.closeBtn} onClick={onClose}>
        ✕
      </button>
    </div>
  )
}

export default ErrorAlert