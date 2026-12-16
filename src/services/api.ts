import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { tokenStorage } from './tokenStorage'

const baseURL = import.meta.env.VITE_API_URL

export const api = axios.create({ baseURL })

api.interceptors.request.use(config => {
    const token = tokenStorage.getAccess()
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
})

let refreshPromise: Promise<string> | null = null

async function refreshAccessToken(): Promise<string> {
    const refresh = tokenStorage.getRefresh()
    if (!refresh) throw new Error('Sem refresh token')

    const { data } = await axios.post(`${baseURL}/refresh-token`, { token: refresh })
    tokenStorage.set(data.token, data.refresh_token)
    return data.token
}

const AUTH_ROUTES = ['/login', '/refresh-token']

api.interceptors.response.use(
    response => response,
    async (error: AxiosError) => {
        const original = error.config as
            | (InternalAxiosRequestConfig & { _retry?: boolean })
            | undefined

        const isAuthRoute = AUTH_ROUTES.some(route => original?.url?.includes(route))

        if (error.response?.status !== 401 || !original || original._retry || isAuthRoute) {
            return Promise.reject(error)
        }

        original._retry = true

        try {
            refreshPromise ??= refreshAccessToken().finally(() => {
                refreshPromise = null
            })

            const newToken = await refreshPromise
            original.headers.Authorization = `Bearer ${newToken}`
            return api(original)
        } catch (refreshError) {
            tokenStorage.clear()
            window.location.href = '/login'
            return Promise.reject(refreshError)
        }
    }
)