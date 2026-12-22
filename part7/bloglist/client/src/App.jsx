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

import Home from './components/Home'
import Footer from './components/Footer'
import BlogList from './components/BlogList'
import Blog from './components/Blog'
import UserList from './components/UserList'
import User from './components/User'
import Notification from './components/Notification'
import SignInForm from './components/SignInForm'
import SignOutButton from './components/SignOutButton'
import AddBlogForm from './components/AddBlogForm'
import PageNotFound from './components/PageNotFound'

import { useAuthenticatedUser } from './hooks/useAuthenticatedUser'

const App = () => {
  const { user } = useAuthenticatedUser()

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

            <Button color="inherit" component={Link} to="/users">
              Users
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

            {user && <SignOutButton />}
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
            <Route path="/users" element={<UserList />} />
            <Route path="/users/:id" element={<User />} />
            <Route path="/create" element={<AddBlogForm />} />
            <Route path="/login" element={<SignInForm />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </ErrorBoundary>

        <Footer />
      </Router>
    </Container>
  )
}

export default App
