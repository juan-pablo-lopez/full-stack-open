const STORAGE_KEY = 'loggedUser'

const getUser = () => {
  const loggedUserJSON = window.localStorage.getItem(STORAGE_KEY)
  return loggedUserJSON ? JSON.parse(loggedUserJSON) : null
}

const saveUser = (user) => {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
}

const removeUser = () => {
  window.localStorage.removeItem(STORAGE_KEY)
}

export { getUser, saveUser, removeUser }