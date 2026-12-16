import { useState, type ReactNode } from 'react'
import { api } from '../services/api'
import { tokenStorage } from '../services/tokenStorage'
import { AuthContext, type User } from './auth-context'

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(() => {
        const stored = localStorage.getItem('user')
        return stored && tokenStorage.getAccess() ? JSON.parse(stored) : null
    })

    async function signIn(email: string, password: string) {
        const { data } = await api.post('/auth/login', { email, password })

        tokenStorage.set(data.token, data.refresh_token)
        localStorage.setItem('user', JSON.stringify(data.user))
        setUser(data.user)
    }

    function signOut() {
        tokenStorage.clear()
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{ user, signIn, signOut }}>
            {children}
        </AuthContext.Provider>
    )
}