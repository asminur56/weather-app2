import apiClient from './apiClient'

const BASE_URL = 'https://restcountries.com/v3.1/alpha'

export const getCountryFlag = async (countryCode) => {
  try {
    const response = await apiClient.get(`${BASE_URL}/${countryCode}`)
    return response.data[0].flags.svg
  } catch (error) {
    console.error('Error fetching country flag:', error)
    return null
  }
}