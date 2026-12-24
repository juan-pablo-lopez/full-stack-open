import { createContext, useState } from 'react'

import { useNotification } from '../hooks/useNotification'
import { createNotificationObject } from '../utils'

import blogService from '../services/blogs'
import loginService from '../services/login'
import { getUser, saveUser, removeUser } from '../services/persistentUser'

const AuthenticatedUserContext = createContext(null)

export default AuthenticatedUserContext

export const AuthenticatedUserContextProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const currentUser = getUser()

    if (currentUser) {
      blogService.setToken(currentUser.token)
    }

    return currentUser
  })
  

  const { notify } = useNotification()

  const signIn = async (credentials) => {
    try {
      const user = await loginService.login(credentials)

      saveUser(user)
      blogService.setToken(user.token)
      setUser(user)

      notify(createNotificationObject(`Welcome ${user.name}!`, null), 'info', 3000)

      return user
    } catch (error) {
      notify(createNotificationObject('Credentials are incorrect!', ['Please try again.']), 'error', 5000 )

      throw error
    }
  }

  const signOut = () => {
    notify(createNotificationObject(`Goodbye ${user.name}!`, null), 'info', 1500)

    blogService.setToken(null)
    setUser(null)
    removeUser()
  }

  return (
    <AuthenticatedUserContext.Provider
      value={{ user, signIn, signOut }}
    >
      {children}
    </AuthenticatedUserContext.Provider>
  )
}
