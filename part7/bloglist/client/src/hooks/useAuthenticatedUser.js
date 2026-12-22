import { useContext } from 'react'
import AuthenticatedUserContext from '../contexts/AuthenticatedUserContext'

export const useAuthenticatedUser = () => {
  const context = useContext(AuthenticatedUserContext)

  if (!context) {
    throw new Error(
      'useAuthenticatedUser must be used within AuthenticatedUserContextProvider'
    )
  }

  return context
}
