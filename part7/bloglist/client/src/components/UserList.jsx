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
import { useUsers } from '../hooks/useUsers'

const UserList = () => {
  const { users, status } = useUsers()
  const { notify } = useNotification()
  const sortedUsers = [...users].sort((a, b) => b.blogs.length - a.blogs.length)

  useEffect(() => {
    if (status.isError) {
      notify(
        createNotificationObject(
          'Failed to load users, please try again.',
          null
        ),
        'error',
        5000
      )
    } else if (status.isPending) {
      notify(
        createNotificationObject('Loading existing users, please wait.', null),
        'info',
        2500
      )
    }  
  }, [status.isPending, status.isError, notify])

  return (
    <>
      <h2>Existing Users</h2>

      <Paper variant="outlined" sx={{ maxWidth: 800 }}>
        <List disablePadding>
          {sortedUsers.map((user, index) => (
            <React.Fragment key={user.id}>
              {index > 0 && <Divider />}

              <ListItemButton
                component={Link}
                to={`/users/${user.id}`}
                sx={{ py: 2, px: 3 }}
              >
                <ListItemText
                  primary={`${user.name} (${user.username})`}
                  secondary={`Blogs created: ${user.blogs.length}`}
                  primarytypographyprops={{
                    fontWeight: 600,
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

export default UserList
