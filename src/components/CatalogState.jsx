/** Каталог қажет экрандарға арналған ортақ жүктелу және қате күйлері. */
export default function CatalogState({ loading, error, onRetry }) {
  if (loading) return <p className="state-message" role="status">Каталог жүктеліп жатыр…</p>
  return (
    <div className="state-message error" role="alert">
      {error}
      {onRetry && <button onClick={onRetry}>Қайталап көру</button>}
    </div>
  )
}
