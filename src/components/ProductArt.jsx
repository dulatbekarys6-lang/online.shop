export default function ProductArt({ product, className = '' }) {
  return (
    <div className={`product-art ${product.tone || 'sand'} ${className}`} aria-hidden="true">
      <span>{product.symbol}</span>
      <i>lumera object № {product.id.slice(-2)}</i>
    </div>
  )
}
