import { Link } from 'react-router-dom'
import CatalogState from '../components/CatalogState'
import ProductArt from '../components/ProductArt'
import { useCart } from '../context/CartContext'
import { useProducts } from '../context/ProductsContext'
import { useCartRows } from '../context/useCartRows'
import { formatPrice } from '../utils/format'

export default function CartPage() {
  const { setQuantity, remove } = useCart()
  const { retry } = useProducts()
  const { rows, total, count, loading, error } = useCartRows()

  return (
    <main className="page-shell cart-page">
      <span className="eyebrow">СІЗ ТАҢДАҒАН БҰЙЫМДАР</span>
      <h1>
        Себет <em>({count})</em>
      </h1>

      {loading || error ? (
        <CatalogState loading={loading} error={error} onRetry={retry} />
      ) : rows.length === 0 ? (
        <div className="empty-cart">
          <div>◌</div>
          <h2>Себет әзірге бос</h2>
          <p>Күніңізге жылылық қосатын бұйымды таңдаңыз.</p>
          <Link className="dark-button" to="/">
            Дүкенге өту <span>↗</span>
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-rows">
            {rows.map(({ id, quantity, product }) => (
              <article className="cart-row" key={id}>
                <ProductArt product={product} />
                <div className="cart-product">
                  <Link to={`/product/${encodeURIComponent(id)}`}>{product.name}</Link>
                  <span>{formatPrice(product.price)}</span>
                  <div className="qty-control">
                    <button aria-label="Санын азайту" onClick={() => setQuantity(id, quantity - 1)}>
                      −
                    </button>
                    <span>{quantity}</span>
                    <button aria-label="Санын көбейту" onClick={() => setQuantity(id, quantity + 1)}>
                      ＋
                    </button>
                  </div>
                </div>
                <strong>{formatPrice(product.price * quantity)}</strong>
                <button className="remove-button" onClick={() => remove(id)} aria-label={`${product.name} тауарын өшіру`}>
                  ×
                </button>
              </article>
            ))}
          </div>
          <aside className="summary">
            <span>БАРЛЫҒЫ</span>
            <strong>{formatPrice(total)}</strong>
            <p>Жеткізу құны тапсырысты рәсімдеу кезінде есептеледі.</p>
            <Link className="dark-button" to="/checkout">
              Тапсырысты рәсімдеу <span>↗</span>
            </Link>
            <Link className="back-link" to="/">
              Сауданы жалғастыру
            </Link>
          </aside>
        </div>
      )}
    </main>
  )
}
