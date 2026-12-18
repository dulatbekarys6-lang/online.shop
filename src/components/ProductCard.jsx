import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import ProductArt from './ProductArt'

export default function ProductCard({ product }) {
  const { add } = useCart()

  return (
    <article className="product-card">
      <Link to={`/product/${encodeURIComponent(product.id)}`} className="product-link">
        <ProductArt product={product} />
        <div className="product-meta">
          <span>{product.category}</span>
          <span className="product-tag">{product.tag}</span>
        </div>
        <h3>{product.name}</h3>
        <p className="card-price">{formatPrice(product.price)}</p>
      </Link>
      <button className="add-button" onClick={() => add(product.id)}>
        Себетке қосу <span>＋</span>
      </button>
    </article>
  )
}
