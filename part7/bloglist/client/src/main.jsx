import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import App from './App'
import { NotificationContextProvider } from './contexts/NotificationContext'
import { AuthenticatedUserContextProvider } from './contexts/AuthenticatedUserContext'

import './index.css'

const queryClient = new QueryClient()

createRoot(document.getElementById('root')).render(
  <NotificationContextProvider>
    <AuthenticatedUserContextProvider>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </AuthenticatedUserContextProvider>
  </NotificationContextProvider>
)
