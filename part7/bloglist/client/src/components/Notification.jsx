import { useNotification } from '../hooks/useNotification'
import { Alert } from '@mui/material'

const Notification = () => {
  const { notification } = useNotification()

  if (!notification) {
    return null
  }

  const { message, type } = notification

  if (!message || !type) {
    return null
  }

  return (
    <Alert style={{ marginTop: 10, marginBottom: 10 }} severity={type}>
      <p style={{ fontWeight: 'bold' }}>{message.intro}</p>
      {message.details && message.details.length > 0 && (
        <ul>
          {message.details.map((detail, index) => (
            <li key={index}>{detail}</li>
          ))}
        </ul>
      )}
    </Alert>
  )
}

export default Notification
