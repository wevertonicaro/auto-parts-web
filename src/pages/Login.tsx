import { isAxiosError } from 'axios'
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import './Login.css'

interface CalloutProps {
    n: number
    x: number
    y: number
    label: string
}

function Callout({ n, x, y, label }: CalloutProps) {
    return (
        <g className="plug__callout">
            <line x1={x} y1={y} x2={215} y2={y} />
            <circle cx={224} cy={y} r={9} />
            <text className="plug__num" x={224} y={y} textAnchor="middle" dominantBaseline="central">
                {n}
            </text>
            <text className="plug__name" x={240} y={y} dominantBaseline="central">
                {label}
            </text>
        </g>
    )
}

// Vista explodida de uma vela de ignição: as peças se encaixam uma vez, ao carregar a página.
function PlugDrawing() {
    return (
        <svg
            className="plug"
            viewBox="0 0 380 510"
            role="img"
            aria-label="Vista explodida de uma vela de ignição, com as peças se encaixando"
        >
            <defs>
                <radialGradient id="spark-glow">
                    <stop offset="0" stopColor="#eafbff" stopOpacity="0.9" />
                    <stop offset="1" stopColor="#7fd8ff" stopOpacity="0" />
                </radialGradient>
            </defs>

            <line className="plug__axis" x1="160" y1="14" x2="160" y2="500" />

            <g className="part part--body">
                <rect x="124" y="256" width="72" height="34" />
                <line x1="148" y1="256" x2="148" y2="290" />
                <line x1="172" y1="256" x2="172" y2="290" />
                <rect x="136" y="290" width="48" height="50" />
                <line x1="136" y1="306" x2="184" y2="298" />
                <line x1="136" y1="317" x2="184" y2="309" />
                <line x1="136" y1="328" x2="184" y2="320" />
                <line x1="136" y1="339" x2="184" y2="331" />
                <Callout n={3} x={196} y={266} label="Corpo com rosca" />
            </g>

            <g className="part part--insulator">
                <rect x="138" y="156" width="44" height="100" rx="5" />
                <line x1="138" y1="172" x2="182" y2="172" />
                <line x1="138" y1="188" x2="182" y2="188" />
                <line x1="138" y1="204" x2="182" y2="204" />
                <Callout n={2} x={182} y={196} label="Isolador cerâmico" />
            </g>

            <g className="part part--terminal">
                <rect x="146" y="108" width="28" height="12" rx="3" />
                <rect x="153" y="120" width="14" height="36" />
                <Callout n={1} x={167} y={132} label="Terminal" />
            </g>

            <g className="part part--gasket">
                <rect x="130" y="290" width="60" height="7" rx="3.5" />
                <Callout n={4} x={190} y={294} label="Junta" />
            </g>

            <g className="part part--electrode">
                <rect x="157" y="340" width="6" height="18" rx="2" />
                <path d="M176 340H181V375H162V370H176Z" />
                <Callout n={5} x={181} y={355} label="Eletrodos" />
            </g>

            <g className="spark" aria-hidden="true">
                <circle cx="160" cy="364" r="24" fill="url(#spark-glow)" />
                <path d="M160 358l-4 4 8 3-4 5" />
            </g>
        </svg>
    )
}

export function Login() {
    const { signIn } = useAuth()
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    async function handleSubmit(e: FormEvent) {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            await signIn(email, password)
            navigate('/')
        } catch (err) {
            setError(
                isAxiosError(err) && err.response?.data?.message
                    ? err.response.data.message
                    : 'Verifique a conexão com o servidor e tente novamente.'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="login">
            <section className="login__brand" aria-label="Auto Parts">
                <p className="login__wordmark">Auto Parts</p>

                <div className="login__figure">
                    <PlugDrawing />
                </div>

                <div>
                    <h2 className="login__headline">Cada peça no lugar certo.</h2>
                    <p className="login__lead">
                        Cadastre marcas e veículos e importe planilhas inteiras de uma vez.
                    </p>
                </div>
            </section>

            <section className="login__panel">
                <div className="login__shell">
                    <p className="login__mobile-brand">Auto Parts</p>

                    <form className="block" onSubmit={handleSubmit}>
                        <header className="block__head">
                            <h1 className="block__title">Acesso ao sistema</h1>
                            <p className="block__hint">Entre com o e-mail e a senha cadastrados.</p>
                        </header>

                        {error && (
                            <div className="block__error" role="alert">
                                <strong>Não foi possível entrar</strong>
                                <span>{error}</span>
                            </div>
                        )}

                        <div className="cell">
                            <label htmlFor="email">E-mail</label>
                            <input
                                id="email"
                                type="email"
                                autoComplete="username"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="cell">
                            <label htmlFor="password">Senha</label>
                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                autoComplete="current-password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                required
                            />
                            <button
                                type="button"
                                className="cell__toggle"
                                aria-controls="password"
                                aria-pressed={showPassword}
                                onClick={() => setShowPassword(value => !value)}
                            >
                                {showPassword ? 'Ocultar' : 'Mostrar'}
                            </button>
                        </div>

                        <button type="submit" className="block__submit" disabled={loading}>
                            {loading && <span className="block__spinner" aria-hidden="true" />}
                            {loading ? 'Entrando…' : 'Entrar'}
                        </button>
                    </form>
                </div>
            </section>
        </main>
    )
}
