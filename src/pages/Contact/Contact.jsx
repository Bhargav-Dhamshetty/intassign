import { useState } from 'react'
import Card from '../../components/Card/Card.jsx'
import Input from '../../components/Form/Input.jsx'
import Button from '../../components/Button/Button.jsx'
import styles from './Contact.module.css'

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', message: '' })

  function handleChange(e) {
    const { id, value } = e.target
    setValues((v) => ({ ...v, [id]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    alert(`Submitted: ${JSON.stringify(values, null, 2)}`)
  }

  return (
    <Card title="Contact" subtitle="We'd love to hear from you!">
      <form className={styles.form} onSubmit={handleSubmit}>
        <Input id="name" label="Name" value={values.name} onChange={handleChange} required />
        <Input id="email" label="Email" value={values.email} type="email" onChange={handleChange} required />
        <label className={styles.areaField} htmlFor="message">
          <span>Message</span>
          <textarea id="message" value={values.message} onChange={handleChange} required />
        </label>
        <Button type="submit">Send</Button>
      </form>
    </Card>
  )
}
