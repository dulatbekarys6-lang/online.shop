import { useMemo } from 'react'
import { useCart } from './CartContext'
import { useProducts } from './ProductsContext'

/** Себет жолдары: баға мен жалпы сома localStorage-тан емес, каталогтан алынады. */
export function useCartRows() {
  const { items } = useCart()
  const { products, loading, error } = useProducts()

  return useMemo(() => {
    const rows = items
      .map((item) => ({ ...item, product: products.find((p) => p.id === item.id) }))
      .filter((row) => row.product)
    const total = rows.reduce((sum, row) => sum + row.product.price * row.quantity, 0)
    const count = rows.reduce((sum, row) => sum + row.quantity, 0)
    return { rows, total, count, loading, error }
  }, [items, products, loading, error])
}
