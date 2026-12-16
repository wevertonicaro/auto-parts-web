import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

import { useCount } from '../hooks/useCount'
import './Dashboard.css'

const ENDPOINTS = {
    automakers: '/automakers',
    cars: '/cars',
}

interface StatProps {
    label: string
    path: string
    to: string
    linkLabel: string
}

function Stat({ label, path, to, linkLabel }: StatProps) {
    const { data, isLoading, isError } = useCount(path)

    return (
        <div className="stat" aria-busy={isLoading}>
            <p className="stat__label">{label}</p>
            <p className="stat__value">{data === undefined ? '—' : data.toLocaleString('pt-BR')}</p>

            {isError ? (
                <p className="stat__error">Não foi possível carregar.</p>
            ) : (
                <Link className="stat__link" to={to}>
                    {linkLabel}
                </Link>
            )}
        </div>
    )
}

export function Dashboard() {
    const { user } = useAuth()
    const firstName = user?.name.split(' ')[0]
    const today = new Date().toLocaleDateString('pt-BR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
    })

    return (
        <>
            <h1 className="page__title">Olá, {firstName}</h1>
            <p className="page__sub">{today}</p>

            <section className="sheet stats" aria-label="Resumo do cadastro">
                <Stat
                    label="Marcas cadastradas"
                    path={ENDPOINTS.automakers}
                    to="/marcas"
                    linkLabel="Ver marcas"
                />
                <Stat
                    label="Veículos cadastrados"
                    path={ENDPOINTS.cars}
                    to="/veiculos"
                    linkLabel="Ver veículos"
                />
            </section>

            <section className="sheet import">
                <div>
                    <h2 className="import__title">Importar veículos</h2>
                    <p className="import__text">
                        Envie uma planilha .csv ou .xlsx com as colunas descricao e marca. Linhas
                        sem marca ou sem modelo são ignoradas.
                    </p>
                </div>

                <Link className="import__button" to="/importacao">
                    Importar planilha
                </Link>
            </section>
        </>
    )
}
