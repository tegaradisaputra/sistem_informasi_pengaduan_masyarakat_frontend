import axios from 'axios'

export const TOKEN_KEY = 'access_token'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY)
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

let refreshPromise = null
let onAuthFailure = null

export function setAuthFailureHandler(handler) {
  onAuthFailure = handler
}

const SKIP_REFRESH_PATHS = ['/auth/login', '/auth/register', '/auth/refresh', '/auth/logout']

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config
    const status = error.response?.status
    const requestUrl = originalRequest?.url || ''
    const canRefresh = status === 401 && originalRequest && !originalRequest._retry
      && !SKIP_REFRESH_PATHS.some((path) => requestUrl.includes(path))
      && localStorage.getItem(TOKEN_KEY)

    if (!canRefresh) return Promise.reject(error)

    originalRequest._retry = true
    try {
      refreshPromise ||= api.post('/auth/refresh').finally(() => {
        refreshPromise = null
      })
      const { data } = await refreshPromise
      if (!data.access_token) throw new Error('Respons refresh tidak berisi access_token')
      localStorage.setItem(TOKEN_KEY, data.access_token)
      originalRequest.headers.Authorization = `Bearer ${data.access_token}`
      return api(originalRequest)
    } catch (refreshError) {
      localStorage.removeItem(TOKEN_KEY)
      onAuthFailure?.()
      return Promise.reject(refreshError)
    }
  },
)

export default api
