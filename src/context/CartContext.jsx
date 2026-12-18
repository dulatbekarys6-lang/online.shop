import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { MAX_QUANTITY, readCart, writeCart } from '../utils/storage'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState(readCart)

  useEffect(() => {
    writeCart(items)
  }, [items])

  const add = useCallback(
    (id) =>
      setItems((old) =>
        old.some((item) => item.id === id)
          ? old.map((item) =>
              item.id === id ? { ...item, quantity: Math.min(MAX_QUANTITY, item.quantity + 1) } : item,
            )
          : [...old, { id, quantity: 1 }],
      ),
    [],
  )

  const setQuantity = useCallback(
    (id, quantity) =>
      setItems((old) =>
        quantity < 1
          ? old.filter((item) => item.id !== id)
          : old.map((item) => (item.id === id ? { ...item, quantity: Math.min(MAX_QUANTITY, quantity) } : item)),
      ),
    [],
  )

  const remove = useCallback((id) => setItems((old) => old.filter((item) => item.id !== id)), [])
  const clear = useCallback(() => setItems([]), [])

  // Мән мемоизацияланады: себет өзгергенде ғана оны қолданатын компоненттер қайта салынады.
  const value = useMemo(
    () => ({ items, add, setQuantity, remove, clear }),
    [items, add, setQuantity, remove, clear],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
