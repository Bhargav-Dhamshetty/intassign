import styles from './Input.module.css'

export default function Input({ label, id, error, ...props }) {
  return (
    <label className={styles.field} htmlFor={id}>
      {label && <span className={styles.label}>{label}</span>}
      <input id={id} className={styles.input} {...props} />
      {error && <span className={styles.error}>{error}</span>}
    </label>
  )
}
