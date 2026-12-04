import { createContext, useState } from 'react'

const NotificationContext = createContext()

export default NotificationContext

export const NotificationContextProvider = (props) => {
  const [notificationMessage, setNotificationMessage] = useState('')

  return (
    <NotificationContext.Provider value={{ notificationMessage, setNotificationMessage }}>
      {props.children}
    </NotificationContext.Provider>
  )
}