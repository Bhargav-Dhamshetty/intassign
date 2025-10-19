import NavBar from '../NavBar/NavBar.jsx'
import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.brand}>React Qualifier</div>
      <NavBar />
    </header>
  )
}
