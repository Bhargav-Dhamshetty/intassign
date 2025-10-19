import styles from './Button.module.css'

export default function Button({ children, variant = 'primary', ...props }) {
  const className = [styles.button, styles[variant]].filter(Boolean).join(' ')
  return (
    <button className={className} {...props}>
      {children}
    </button>
  )
}
