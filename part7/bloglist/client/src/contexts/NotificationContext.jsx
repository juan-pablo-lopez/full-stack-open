import { createContext, useEffect, useRef, useState, useCallback } from 'react'

const NotificationContext = createContext(null)

export default NotificationContext

export const NotificationContextProvider = ({ children }) => {
  const [notification, setNotification] = useState(null)
  const timerId = useRef(null)

  const clearNotification = useCallback(() => {
    if (timerId.current !== null) {
      clearTimeout(timerId.current)
      timerId.current = null
    }

    setNotification(null)
  }, [])

  const notify = useCallback((message, type, duration) => {
    if (timerId.current !== null) {
      clearTimeout(timerId.current)
    }

    setNotification({ message: message, type: type })

    if (duration > 0) {
      timerId.current = setTimeout(() => {
        setNotification(null)
        timerId.current = null
      }, duration)
    }
  }, [])

  useEffect(() => {
    return () => {
      if (timerId.current !== null) {
        clearTimeout(timerId.current)
      }
    }
  }, [])

  return (
    <NotificationContext.Provider
      value={{ notification, notify, clearNotification }}
    >
      {children}
    </NotificationContext.Provider>
  )
}
