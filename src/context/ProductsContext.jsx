import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const ProductsContext = createContext(null)

const isValidProduct = (p) =>
  p && typeof p.id === 'string' && typeof p.name === 'string' && Number.isFinite(p.price) && p.price >= 0

/**
 * Каталог бүкіл қолданбаға бір рет жүктеледі, сондықтан деректер қайталанбайды.
 * AbortController арқылы сұрауды тоқтатуға болады.
 */
export function ProductsProvider({ children }) {
  const [state, setState] = useState({ products: [], loading: true, error: '' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setState((old) => ({ ...old, loading: true, error: '' }))

    fetch(`${import.meta.env.BASE_URL}products.json`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Каталогты жүктеу мүмкін болмады. Қайталап көріңіз.')
        return response.json()
      })
      .then((data) => {
        if (!Array.isArray(data)) throw new Error('Каталог пішімі қате.')
        setState({ products: data.filter(isValidProduct), loading: false, error: '' })
      })
      .catch((error) => {
        if (error.name === 'AbortError') return
        setState({ products: [], loading: false, error: error.message || 'Каталогты жүктеу мүмкін болмады.' })
      })

    return () => controller.abort()
  }, [attempt])

  const retry = useCallback(() => setAttempt((n) => n + 1), [])
  const value = useMemo(() => ({ ...state, retry }), [state, retry])

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>
}

export const useProducts = () => useContext(ProductsContext)
