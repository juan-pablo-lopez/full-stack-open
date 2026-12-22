import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TextField, Button } from '@mui/material'

import { useBlogs } from '../hooks/useBlogs'

const AddBlogForm = () => {
  const { addBlog } = useBlogs()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')
  const [likes, setLikes] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()

    const blog = {
      title: title,
      author: author,
      url: url,
      likes: Number(likes)
    }

    try {
      await addBlog(blog)

      setTitle('')
      setAuthor('')
      setUrl('')
      setLikes('')

      navigate('/blogs')
    } catch {
      console.log('An error happened, so we stay in the form.')
    }
  }

  return (
    <>
      <h2>Add Blog Entry</h2>
      <form onSubmit={handleSubmit}>
        <TextField
          label="Title"
          fullWidth={true}
          margin="dense"
          value={title}
          onChange={({ target }) => setTitle(target.value)}
        />
        <TextField
          label="Author"
          fullWidth={true}
          margin="dense"
          value={author}
          onChange={({ target }) => setAuthor(target.value)}
        />
        <TextField
          label="URL"
          fullWidth={true}
          margin="dense"
          value={url}
          onChange={({ target }) => setUrl(target.value)}
        />
        <TextField
          label="Likes"
          fullWidth={true}
          margin="dense"
          value={likes}
          onChange={({ target }) => setLikes(target.value)}
        />
        <div>
          <Button type="submit" variant="contained" style={{ marginTop: 10 }}>
            Add
          </Button>
        </div>
      </form>
    </>
  )
}

export default AddBlogForm
