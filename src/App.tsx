import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/AppLayout'
import { ComingSoon } from './pages/ComingSoon'
import { Dashboard } from './pages/Dashboard'
import { Login } from './pages/Login'
import { PrivateRoute } from './routes/PrivateRoute'

export function App() {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />

            <Route element={<PrivateRoute />}>
                <Route element={<AppLayout />}>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/marcas" element={<ComingSoon title="Marcas" />} />
                    <Route path="/veiculos" element={<ComingSoon title="Veículos" />} />
                    <Route path="/importacao" element={<ComingSoon title="Importar veículos" />} />
                </Route>
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}
