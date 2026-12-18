import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import CatalogState from '../components/CatalogState'
import Field from '../components/Field'
import { useCart } from '../context/CartContext'
import { useProducts } from '../context/ProductsContext'
import { useCartRows } from '../context/useCartRows'
import { formatPrice } from '../utils/format'
import { validateCheckout } from '../utils/validation'

const EMPTY_FORM = { name: '', phone: '', address: '' }

export default function CheckoutPage() {
  const { clear } = useCart()
  const { retry } = useProducts()
  const { rows, total, loading, error } = useCartRows()
  const navigate = useNavigate()

  // Форма мәндері тек компонент күйінде болады: localStorage-та да, желіде де сақталмайды.
  const [values, setValues] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((old) => ({ ...old, [name]: value }))
    if (errors[name]) setErrors((old) => ({ ...old, [name]: undefined }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = validateCheckout(values)
    if (rows.length === 0) next.cart = 'Тапсырысты рәсімдеу үшін алдымен тауар қосыңыз.'
    setErrors(next)
    if (Object.keys(next).length > 0) return
    setValues(EMPTY_FORM)
    clear()
    setDone(true)
  }

  if (done) {
    return (
      <main className="page-shell success-page">
        <div>✓</div>
        <span className="eyebrow">ТАПСЫРЫС ҚАБЫЛДАНДЫ (ДЕМО)</span>
        <h1>
          Сеніміңізге <em>рақмет.</em>
        </h1>
        <p>Бұл — оқу мақсатындағы үлгі: тапсырыс пен байланыс деректері жіберілген де, сақталған да жоқ.</p>
        <button className="dark-button" onClick={() => navigate('/')}>
          Дүкенге қайту <span>↗</span>
        </button>
      </main>
    )
  }

  if (loading || error) {
    return (
      <main className="page-shell">
        <CatalogState loading={loading} error={error} onRetry={retry} />
      </main>
    )
  }

  if (rows.length === 0) {
    return (
      <main className="page-shell checkout-page">
        <div className="empty-cart">
          <div>◌</div>
          <h2>Рәсімдейтін тапсырыс жоқ</h2>
          <p>Себет бос. Алдымен тауар таңдаңыз.</p>
          <Link className="dark-button" to="/">
            Дүкенге өту <span>↗</span>
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="page-shell checkout-page">
      <span className="eyebrow">СОҢҒЫ ҚАДАМ</span>
      <h1>
        <em>Тапсырысты</em> рәсімдеу
      </h1>
      {errors.cart && (
        <p className="form-error" role="alert">
          {errors.cart} <Link to="/">Дүкенге</Link>
        </p>
      )}
      <div className="checkout-layout">
        <form onSubmit={handleSubmit} noValidate>
          <h2>Қайда жеткізу керек?</h2>
          <Field
            label="Аты-жөні"
            name="name"
            value={values.name}
            onChange={handleChange}
            error={errors.name}
            autoComplete="name"
            maxLength={80}
            placeholder="Мысалы, Әлия Нұрланова"
          />
          <Field
            label="Телефон нөмірі"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={handleChange}
            error={errors.phone}
            autoComplete="tel"
            maxLength={24}
            placeholder="+7 700 000 00 00"
          />
          <Field
            multiline
            label="Жеткізу мекенжайы"
            name="address"
            rows={3}
            value={values.address}
            onChange={handleChange}
            error={errors.address}
            autoComplete="street-address"
            maxLength={200}
            placeholder="Қала, көше, үй, пәтер"
          />
          <div className="payment-note">
            <span>✳</span>
            <div>
              <b>Жеткізу кезінде төлеу</b>
              <p>Карта нөмірін енгізудің қажеті жоқ. Бұл жобада төлем тек көрсетілім ретінде берілген.</p>
            </div>
          </div>
          <button className="dark-button" type="submit">
            Демо-тапсырысты растау <span>↗</span>
          </button>
          <p className="privacy-note">Форма деректері браузерде қалады, желіге жіберілмейді және сақталмайды.</p>
        </form>
        <aside className="summary checkout-summary">
          <span>СІЗДІҢ ТАПСЫРЫСЫҢЫЗ</span>
          {rows.map(({ id, quantity, product }) => (
            <div className="checkout-line" key={id}>
              <span>
                {product.name} × {quantity}
              </span>
              <b>{formatPrice(product.price * quantity)}</b>
            </div>
          ))}
          <div className="checkout-total">
            <span>Барлығы</span>
            <strong>{formatPrice(total)}</strong>
          </div>
        </aside>
      </div>
    </main>
  )
}
