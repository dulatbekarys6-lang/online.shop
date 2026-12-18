import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import CatalogState from '../components/CatalogState'
import ProductArt from '../components/ProductArt'
import { useCart } from '../context/CartContext'
import { useProducts } from '../context/ProductsContext'
import { formatPrice } from '../utils/format'

export default function ProductPage() {
  const { id } = useParams()
  const { products, loading, error, retry } = useProducts()
  const { add } = useCart()
  const [added, setAdded] = useState(false)

  if (loading || error) {
    return (
      <main className="page-shell">
        <CatalogState loading={loading} error={error} onRetry={retry} />
      </main>
    )
  }

  const product = products.find((p) => p.id === id)
  if (!product) {
    return (
      <main className="page-shell">
        <p className="state-message">
          Тауар табылмады. <Link to="/">Дүкенге қайту</Link>
        </p>
      </main>
    )
  }

  return (
    <main className="page-shell product-detail">
      <div>
        <ProductArt product={product} className="detail-art" />
      </div>
      <div className="detail-copy">
        <span className="eyebrow">
          {product.category} · {product.tag}
        </span>
        <h1>{product.name}</h1>
        <p className="detail-description">{product.description}</p>
        <p className="detail-price">{formatPrice(product.price)}</p>
        <button
          className="dark-button"
          onClick={() => {
            add(product.id)
            setAdded(true)
          }}
        >
          {added ? 'Себетке қосылды ✓' : 'Себетке қосу'} <span>＋</span>
        </button>
        <p className="small-note">Қазақстан бойынша ұқыпты жеткізу · 2–5 күн</p>
        <Link className="back-link" to="/">
          ← Барлық бұйымдар
        </Link>
      </div>
    </main>
  )
}
