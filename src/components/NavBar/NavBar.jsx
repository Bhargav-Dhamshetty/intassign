import { NavLink } from 'react-router-dom'
import styles from './NavBar.module.css'

export default function NavBar() {
  return (
    <nav className={styles.nav}>
      <NavLink to="/" end className={({ isActive }) => isActive ? styles.active : undefined}>Home</NavLink>
      <NavLink to="/about" className={({ isActive }) => isActive ? styles.active : undefined}>About</NavLink>
      <NavLink to="/contact" className={({ isActive }) => isActive ? styles.active : undefined}>Contact</NavLink>
    </nav>
  )
}
