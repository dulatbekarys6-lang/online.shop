import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Header() {
  const { items } = useCart()
  const count = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="site-header">
      <Link to="/" className="brand" aria-label="Lumera — басты бет">
        lumera<span>®</span>
      </Link>
      <nav>
        <NavLink to="/">Дүкен</NavLink>
        <NavLink to="/about">Біз туралы</NavLink>
        <NavLink to="/security">Қауіпсіздік</NavLink>
      </nav>
      <Link className="cart-link" to="/cart">
        Себет <b>{count}</b>
      </Link>
    </header>
  )
}
