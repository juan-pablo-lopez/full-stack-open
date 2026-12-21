import { useNotification } from './useNotification'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'

import blogService from '../services/blogs'
import { createNotificationObject, formatError } from '../utils'

export const useBlogs = () => {
  const queryClient = useQueryClient()
  const { notify } = useNotification()

  const result = useQuery({
    queryKey: ['blogs'],
    queryFn: blogService.getAll,
    retry: false,
  })

  const createBlogMutation = useMutation({
    mutationFn: blogService.post,
    onSuccess: (newBlog) => {
      queryClient.setQueryData(['blogs'], (oldBlogs = []) =>
        oldBlogs.concat(newBlog)
      )
      notify(
        createNotificationObject('New entry created for:', [
          `Title: ${newBlog.title}`,
          `Author: ${newBlog.author}`,
        ]),
        'success',
        5000
      )
    },
    onError: (error) => {
      const errors = error.response?.data?.error

      const message = Array.isArray(errors)
        ? createNotificationObject(
            'An error happened when trying to create this blog entry.',
            errors.map(formatError)
          )
        : createNotificationObject(
            error.response?.data?.error || 'An unexpected error occurred.',
            null
          )

      notify(message, 'error', 5000)
    },
  })

  /*
  const likeBlogMutation = useMutation({
    mutationFn: increaseLike,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
    }
    onError: () => {
      notify(
        messageObject('Error trying to like a blog', ['Please try again']),
        'success',
        5000
      )
    }
  })
  */

  return {
    blogs: result.data ?? [],
    status: {
      isPending: result.isPending,
      isError: result.isError,
      error: result.error,
    },
    addBlogToDatabase: (content) => createBlogMutation.mutateAsync(content),
    //like: (blog) => likeBlogMutation.mutate(blog)
  }
}
