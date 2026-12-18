import { useMemo, useState } from 'react'
import CatalogState from '../components/CatalogState'
import ProductCard from '../components/ProductCard'
import { useProducts } from '../context/ProductsContext'

export default function Home() {
  const { products, loading, error, retry } = useProducts()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Барлығы')

  const categories = useMemo(() => ['Барлығы', ...new Set(products.map((p) => p.category))], [products])
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter(
      (p) =>
        `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(q) &&
        (category === 'Барлығы' || p.category === category),
    )
  }, [products, query, category])

  // <a href="#catalog"> с HashRouter өзгертеді, өйткені хэш маршрут ретінде қолданылады.
  const scrollToCatalog = () => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">БАЯУ ӨМІР · КҮНДЕЛІККЕ АРНАЛҒАН</span>
          <h1>
            Жайлы үй —
            <br /><em>қарапайым заттар.</em>
          </h1>
          <p>
            Қайта-қайта қолданғың келетін бұйымдар. Күнделікті өмірге жылылық қосу үшін ықыласпен жасалған.
          </p>
          <button type="button" className="dark-button" onClick={scrollToCatalog}>
            Таңдау жасау <span>↘</span>
          </button>
        </div>
        <div className="hero-art">
          <div className="hero-sun"></div>
          <div className="hero-vase">◖</div>
          <span className="hero-stamp">
            үйдің жайлы
            <br />
            таңдарына
          </span>
          <span className="hero-caption">
            № 04 топтама
            <br />
            Тыныш үй, 2026
          </span>
        </div>
        <div className="hero-bottom">
          <span>01 — 06 / ТОПТАМА</span>
          <span>
            ҰСАҚ-ТҮЙЕГІНЕ ДЕЙІН ОЙЛАСТЫРЫЛҒАН <b>✳</b>
          </span>
          <span>АЛМАТЫ · ҚАЗАҚСТАН</span>
        </div>
      </section>

      <section className="catalog section-wrap" id="catalog">
        <div className="section-heading">
          <div>
            <span className="eyebrow">БІЗДІҢ ДҮКЕН</span>
            <h2>
              Мінезі бар <em>бұйымдар</em>
            </h2>
          </div>
          <span className="muted">01-топтама — 2026</span>
        </div>

        <div className="filters">
          <label className="search-box">
            <span>⌕</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Өзіңізге керегін табыңыз"
              aria-label="Тауарларды іздеу"
            />
            <kbd>↵</kbd>
          </label>
          <div className="category-list">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? 'chip active' : 'chip'}
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {loading || error ? (
          <CatalogState loading={loading} error={error} onRetry={retry} />
        ) : filtered.length === 0 ? (
          <p className="state-message">Ештеңе табылмады. Басқа сөзбен іздеп көріңіз.</p>
        ) : (
          <div className="product-grid">
            {filtered.map((product) => (
              <ProductCard product={product} key={product.id} />
            ))}
          </div>
        )}
      </section>

      <section className="note-band">
        <span>«</span>
        <p>
          Жайлылық — сән үлгісі ғана емес.
          <br />
          Ол — өзіңе деген шағын қамқорлық.
        </p>
        <span>lumera журналы · 001</span>
      </section>
    </>
  )
}
