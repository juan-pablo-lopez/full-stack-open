import { createRoot } from 'react-dom/client'

import App from './App'
import { NotificationContextProvider } from './contexts/NotificationContext'

import './index.css'

createRoot(document.getElementById('root')).render(
  <NotificationContextProvider>
    <App />
  </NotificationContextProvider>
)
