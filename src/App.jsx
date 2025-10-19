import { Outlet } from 'react-router-dom'
import Header from './components/Header/Header.jsx'
import Footer from './components/Footer/Footer.jsx'
import styles from './styles/App.module.css'
import AppRoutes from './router.jsx'

export default function App() {
  return (
    <div className={styles.appRoot}>
      <div className={styles.mobileShell}>
        <Header />
        <main className={styles.main}>
          <AppRoutes />
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  )
}
