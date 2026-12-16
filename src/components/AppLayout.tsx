import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import './AppLayout.css'

const links = [
    { to: '/', label: 'Início', end: true },
    { to: '/marcas', label: 'Marcas', end: false },
    { to: '/veiculos', label: 'Veículos', end: false },
    { to: '/importacao', label: 'Importar veículos', end: false },
]

export function AppLayout() {
    const { user, signOut } = useAuth()

    return (
        <div className="app">
            <aside className="app__side">
                <p className="app__wordmark">Auto Parts</p>

                <nav className="app__nav" aria-label="Principal">
                    <ul>
                        {links.map(link => (
                            <li key={link.to}>
                                <NavLink to={link.to} end={link.end} className="app__link">
                                    {link.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="app__user">
                    <p className="app__user-name">{user?.name}</p>
                    <p className="app__user-email">{user?.email}</p>
                    <button type="button" className="app__signout" onClick={signOut}>
                        Sair
                    </button>
                </div>
            </aside>

            <main className="app__main">
                <Outlet />
            </main>
        </div>
    )
}
