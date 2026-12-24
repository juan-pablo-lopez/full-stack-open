import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { jwtDecode } from 'jwt-decode'
import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Link,
  ListItemText,
  Stack,
  TextField,
  Typography
} from '@mui/material'
import PageNotFound from './PageNotFound'

import { useBlogs } from '../hooks/useBlogs'
import { useAuthenticatedUser } from '../hooks/useAuthenticatedUser'

const Blog = () => {
  const [showCommentForm, setShowCommentForm] = useState(false)
  const [commentText, setCommentText] = useState('')
  const { blogs, status, likeBlog, deleteBlog, addComment } = useBlogs()
  const { user } = useAuthenticatedUser()
  const decoded = user ? jwtDecode(user.token) : null

  const navigate = useNavigate()
  const id = useParams().id

  if (status.isPending) {
    return <Typography>Loading blog...</Typography>
  }

  if (status.isError) {
    return <Typography color="error">Error loading blogs.</Typography>
  }

  const blog = blogs.find((b) => b.id === id)

  if (!blog) {
    return <PageNotFound details="Requested blog does not exist!" />
  }

  const hasComments = blog.comments.length > 0

  const createdByCurrentUser = Boolean(
    decoded?.id &&
    decoded?.username &&
    blog.user.id === decoded.id &&
    blog.user.username === decoded.username
  )

  const handleLike = async (event) => {
    event.preventDefault()

    try {
      await likeBlog(blog.id, blog.title, { likes: blog.likes + 1 })
    } catch {
      console.log(`An error happened liking '${blog.title}', notification already displayed by hook.`)
    }
  }

  const handleRemove = async (event) => {
    event.preventDefault()
    if (!window.confirm(`Remove '${blog.title}' entry?`)) {
      return
    }

    try {
      await deleteBlog(blog.id, blog.title)
      navigate('/blogs')
    } catch {
      console.log(`An error happened deleting '${blog.title}', notification already displayed by hook.`)
    }
  }

  const handleCancelComment = (event) => {
    event.preventDefault()

    const cancel = showCommentForm
    setShowCommentForm(!showCommentForm)
    if (cancel) {
      setCommentText('')
    }
  }

  const handleAddComment = async (event) => {
    event.preventDefault()

    try {
      await addComment(blog.id, commentText)
      setCommentText('')
      setShowCommentForm(false)
    } catch {
      console.log(`An error happened adding a comment to '${blog.title}', notification already displayed by hook.`)
    }
  }

  return (
    <>
      <h2>{blog.title}</h2>

      <Card variant="outlined" sx={{ mt: 2, maxWidth: 700 }}>
        <CardContent>
          <Stack spacing={2}>
            <Typography color="text.secondary">
              By{' '}
              <Box component="span" sx={{ fontWeight: 'bold' }}>
                {blog.author}
              </Box>
            </Typography>

            <Typography color="text.secondary">
              <Link
                href={blog.url}
                target="_blank"
                rel="noopener noreferrer"
                sx={{ overflowWrap: 'anywhere' }}
              >
                {blog.url}
              </Link>
            </Typography>

            <Typography>
              Likes:{' '}
              <Box component="span" sx={{ fontWeight: 'bold' }}>
                {blog.likes}
              </Box>
            </Typography>

            <Typography color="text.secondary">
              Entry added by:{' '}
              <Box component="span" sx={{ fontWeight: 'bold' }}>
                {blog.user.name}
              </Box>
            </Typography>

            {decoded && (
              <>
                <Divider />

                {showCommentForm && (<Stack
                  direction="row"
                  spacing={2}
                  sx={{
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    flexWrap: 'wrap'
                  }}
                >
                  <TextField
                    label="Enter your comment"
                    multiline
                    minRows={2}
                    maxRows={5}
                    fullWidth
                    value={commentText}
                    onChange={(event) => setCommentText(event.target.value)}
                  />
                </Stack>)}

                <Stack
                  direction="row"
                  spacing={2}
                  sx={{
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                    flexWrap: 'wrap'
                  }}
                >
                  {showCommentForm && (<Button
                    variant="contained"
                    size="small"
                    disabled={!commentText.trim()}
                    onClick={handleAddComment}
                  >
                    Add comment
                  </Button>)}
                  <Button
                    variant="outlined"
                    color={ showCommentForm ? 'error' : 'info' }
                    size="small"
                    onClick={handleCancelComment}
                  >
                    {showCommentForm ? 'Cancel' : 'Comment'}
                  </Button>

                  {!showCommentForm &&(<Button
                    variant="outlined"
                    size="small"
                    onClick={handleLike}
                  >
                    Like
                  </Button>)}

                  {!showCommentForm && createdByCurrentUser && (
                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                      onClick={handleRemove}
                    >
                      Remove
                    </Button>
                  )}
                </Stack>

              </>
            )}

            {hasComments && (
              <>
                <Divider />
                <h3>Comments:</h3>
                <Card sx={{ border: 'none', boxShadow: 'none', mt: 2, maxWidth: 700 }}>

                  <CardContent sx={{ py: 1, '&:last-child': { pb: 0 } }}>
                    <Stack spacing={0}>
                      {blog.comments.map((comment, index) => (
                        <React.Fragment key={comment.id}>
                          {index > 0 && <Divider />}
                          <ListItemText
                            primary={`${comment.content}`}
                            sx={{ my: 0.75 }}
                          />
                        </React.Fragment>
                      ))}
                    </Stack>
                  </CardContent>

                </Card>
              </>
            )}
          </Stack>
        </CardContent>
      </Card>
    </>
  )
}

export default Blog
