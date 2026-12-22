import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import {
  Alert,
  AppBar,
  Box,
  Button,
  Container,
  Toolbar,
  Typography,
} from '@mui/material'
import { ErrorBoundary, getErrorMessage } from 'react-error-boundary'

import blogService from './services/blogs'
import loginService from './services/login'

import Home from './components/Home'
import Footer from './components/Footer'
import BlogList from './components/BlogList'
import Blog from './components/Blog'
import Notification from './components/Notification'
import SignInForm from './components/SignInForm'
import SignOutButton from './components/SignOutButton'
import AddBlogForm from './components/AddBlogForm'
import PageNotFound from './components/PageNotFound'

import { useNotification } from './hooks/useNotification'
import { createNotificationObject } from './utils'

const App = () => {
  const { notify } = useNotification()

  const [user, setUser] = useState(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedUser')
    if (loggedUserJSON) {
      const currentUser = JSON.parse(loggedUserJSON)
      blogService.setToken(currentUser.token)
      return currentUser
    }
    return null
  })

  const handleSignIn = async (credentials) => {
    try {
      const user = await loginService.login(credentials)

      window.localStorage.setItem('loggedUser', JSON.stringify(user))
      blogService.setToken(user.token)

      setUser(user)

      notify(
        createNotificationObject(`Welcome ${user.name}!`, null),
        'info',
        1500
      )
    } catch {
      notify(
        createNotificationObject('Credentials are incorrect!', [
          'Please try again.',
        ]),
        'error',
        2000
      )
    }
  }

  const handleSignOut = () => {
    notify(
      createNotificationObject(`Goodbye ${user.name}!`, null),
      'info',
      1500
    )

    blogService.setToken(null)
    setUser(null)

    window.localStorage.removeItem('loggedUser')
  }

  return (
    <Container>
      <Router>
        <AppBar position="static">
          <Toolbar>
            <Typography
              variant="h6"
              component={Link}
              to="/"
              sx={{ color: 'inherit', textDecoration: 'none', mr: 3 }}
            >
              Bloglist Application
            </Typography>

            <Box sx={{ flexGrow: 1 }} />

            <Button color="inherit" component={Link} to="/blogs">
              Blogs
            </Button>

            {user && (
              <Button color="inherit" component={Link} to="/create">
                New Blog
              </Button>
            )}

            {!user && (
              <Button color="inherit" component={Link} to="/login">
                Sign In
              </Button>
            )}

            {user && <SignOutButton handleSignOut={handleSignOut} />}
          </Toolbar>
        </AppBar>

        <Notification />

        <ErrorBoundary
          fallbackRender={({ error }) => (
            <Alert style={{ marginTop: 10, marginBottom: 10 }} severity="error">
              <p style={{ fontWeight: 'bold' }}>
                Oops! Something is not working as expected.
              </p>
              <div style={{ padding: 10 }}>{getErrorMessage(error)}</div>
            </Alert>
          )}
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blogs" element={<BlogList />} />
            <Route path="/blogs/:id" element={<Blog />} />
            <Route path="/create" element={<AddBlogForm />} />
            <Route path="/login" element={<SignInForm onSignIn={handleSignIn} />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </ErrorBoundary>

        <Footer />
      </Router>
    </Container>
  )
}

export default App
