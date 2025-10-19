import Card from '../../components/Card/Card.jsx'
import Button from '../../components/Button/Button.jsx'
import styles from './Home.module.css'

export default function Home() {
  return (
    <div className={styles.container}>
      <Card title="Welcome" subtitle="React Qualifier Task">
        <p>
          This is a starter implementation to convert an Adobe XD design into a pixel-perfect, responsive React app. Update the tokens to match your design.
        </p>
      </Card>

      <Card title="Get Started" subtitle="Explore pages and components" actions={
        <>
          <Button onClick={() => alert('Primary action')}>Primary</Button>
          <Button variant="secondary" onClick={() => alert('Secondary action')}>Secondary</Button>
        </>
      }>
        <ul className={styles.list}>
          <li>Header, Footer, NavBar</li>
          <li>Reusable Button, Card, Input</li>
          <li>Routing with react-router-dom</li>
          <li>Mobile-centered layout with shadowed shell</li>
        </ul>
      </Card>
    </div>
  )
}
