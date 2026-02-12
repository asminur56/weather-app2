import axios from 'axios'

const apiClient = axios.create({
  timeout: 10000,
})

// Add response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Server responded with error status
      const message = error.response.data?.message || error.response.statusText
      return Promise.reject(new Error(message))
    } else if (error.request) {
      // Request made but no response
      return Promise.reject(new Error('No response from server. Check your internet connection.'))
    } else {
      // Error in request setup
      return Promise.reject(new Error(error.message))
    }
  }
)

export default apiClient