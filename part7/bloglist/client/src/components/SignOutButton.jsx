import { useNavigate } from 'react-router-dom'
import { Button } from '@mui/material'

import { useAuthenticatedUser } from '../hooks/useAuthenticatedUser'

const SignOutButton = () => {
  const navigate = useNavigate()

  const { signOut } = useAuthenticatedUser()

  const handleClick = (event) => {
    event.preventDefault()
    signOut()
    navigate('/blogs')
  }

  return (
    <Button color="inherit" onClick={handleClick}>
      Sign Out
    </Button>
  )
}

export default SignOutButton
