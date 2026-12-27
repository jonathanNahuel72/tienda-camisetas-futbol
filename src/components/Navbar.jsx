import { Link, NavLink } from 'react-router-dom'
import categories from '../data/categories'
import CartWidget from './CartWidget'
import UserMenu from './UserMenu'
import './Navbar.css'

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="navbar-brand">
        ⚽ Camisetas Store
      </Link>

      <nav>
        <ul className="navbar-categories">
          {categories.map((category) => (
            <li key={category.id}>
              <NavLink to={`/category/${category.id}`} className="navbar-link">
                {category.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="navbar-actions">
        <UserMenu />
        <CartWidget />
      </div>
    </header>
  )
}

export default Navbar
