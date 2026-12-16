import { useQuery } from '@tanstack/react-query'
import { api } from '../services/api'

// Aceita lista simples ou resposta paginada ({ total } / { data: [] } / { items: [] }).
function extractCount(payload: unknown): number {
    if (Array.isArray(payload)) return payload.length

    if (payload && typeof payload === 'object') {
        const body = payload as Record<string, unknown>

        for (const key of ['total', 'count', 'totalRecords']) {
            if (typeof body[key] === 'number') return body[key]
        }

        for (const key of ['data', 'items', 'results']) {
            const list = body[key]
            if (Array.isArray(list)) return list.length
        }
    }

    throw new Error('Formato de resposta inesperado')
}

export function useCount(path: string) {
    return useQuery({
        queryKey: ['count', path],
        queryFn: async () => extractCount((await api.get(path)).data),
        staleTime: 60_000,
        retry: false,
    })
}
