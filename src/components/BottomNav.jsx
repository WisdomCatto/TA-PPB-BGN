import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import Icon from '../components/Icon.jsx'

const ITEMS = [
  { to: '/', label: 'Beranda', icon: 'home', end: true },
  { to: '/reviews', label: 'Review', icon: 'reviews' },
  { to: '/genres', label: 'Genre', icon: 'genre' },
  { to: '/admin', label: 'Admin', icon: 'admin', adminOnly: true },
  { to: '/about', label: 'Tentang', icon: 'info' },
]

// Bottom Navigation Bar (gaya Material 3 NavigationBar seperti Modul 2)
export default function BottomNav() {
  const { user } = useAuth()
  const items = ITEMS.filter((item) => !item.adminOnly || user)

  return (
    <nav className="bottom-nav" aria-label="Navigasi utama">
      <ul>
        {items.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.end}
              className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}
            >
              <span className="nav-indicator">
                <Icon name={item.icon} />
              </span>
              <span className="nav-label">{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}