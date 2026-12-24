import React from 'react'
import { useParams } from 'react-router-dom'
import {
  Card,
  CardContent,
  Divider,
  ListItemText,
  Stack,
  Typography
} from '@mui/material'
import PageNotFound from './PageNotFound'

import { useUsers } from '../hooks/useUsers'

const Blog = () => {
  const { users, status } = useUsers()

  const id = useParams().id

  if (status.isPending) {
    return <Typography>Loading blog...</Typography>
  }

  if (status.isError) {
    return <Typography color="error">Error loading blogs.</Typography>
  }

  const user = users.find((b) => b.id === id)

  if (!user) {
    return <PageNotFound details="Requested user does not exist!" />
  }

  return (
    <>
      <h2>{user.name}</h2>
      <h3>Blogs added:</h3>
      <Card variant="outlined" sx={{ mt: 2, maxWidth: 700 }}>

        <CardContent>
          <Stack spacing={2}>
            {user.blogs.map((blog, index) => (
              <React.Fragment key={blog.id}>
                {index > 0 && <Divider />}
                <ListItemText
                  primary={`${blog.title} by ${blog.author}`}
                  secondary={`Likes: ${blog.likes}`}
                  primarytypographyprops={{
                    fontWeight: 600,
                  }}
                />
              </React.Fragment>
            ))}
          </Stack>
        </CardContent>

      </Card>
    </>
  )
}

export default Blog
