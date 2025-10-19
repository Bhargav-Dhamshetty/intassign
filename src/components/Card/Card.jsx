import styles from './Card.module.css'

export default function Card({ title, subtitle, children, actions }) {
  return (
    <section className={styles.card}>
      {(title || subtitle) && (
        <header className={styles.header}>
          {title && <h3 className={styles.title}>{title}</h3>}
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </header>
      )}
      <div className={styles.content}>{children}</div>
      {actions && <footer className={styles.footer}>{actions}</footer>}
    </section>
  )
}
