import React from 'react'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Paper,
  List,
  ListItemButton,
  ListItemText,
  Divider
} from '@mui/material'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'

import { useNotification } from '../hooks/useNotification'
import { createNotificationObject } from '../utils'
import { useBlogs } from '../hooks/useBlogs'

const BlogList = () => {
  const { blogs, status } = useBlogs()
  const { notify } = useNotification()
  const sortedBlogs = [...blogs].sort((a, b) => b.likes - a.likes)

  useEffect(() => {
    if (status.isError) {
      notify(
        createNotificationObject(
          'Failed to load blogs, please try again.',
          null
        ),
        'error',
        5000
      )
    } else if (status.isPending) {
      notify(
        createNotificationObject('Loading existing blogs, please wait.', null),
        'info',
        2500
      )
    }  
  }, [status.isPending, status.isError, notify])



  return (
    <>
      <h2>Existing Blogs</h2>

      <Paper variant="outlined" sx={{ maxWidth: 800 }}>
        <List disablePadding>
          {sortedBlogs.map((blog, index) => (
            <React.Fragment key={blog.id}>
              {index > 0 && <Divider />}

              <ListItemButton
                component={Link}
                to={`/blogs/${blog.id}`}
                sx={{ py: 2, px: 3 }}
              >
                <ListItemText
                  primary={blog.title}
                  secondary={`by ${blog.author}`}
                  slotProps={{
                    primary: {
                      sx: { fontWeight: 600 }
                    }
                  }}
                />
                <ChevronRightIcon color="action" />
              </ListItemButton>
            </React.Fragment>
          ))}
        </List>
      </Paper>
    </>
  )
}

export default BlogList
