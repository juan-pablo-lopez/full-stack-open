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

  const likeBlogMutation = useMutation({
    mutationFn: ({ id, content }) => {
      return blogService.increaseLike(id, content)
    },
    onSuccess: (likedBlog) => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
      notify(
        createNotificationObject(`Blog '${likedBlog.title}' liked!`, null),
        'success',
        3000
      )
    },
    onError: (_, variables) => {
      notify(
        createNotificationObject(`Error trying to like blog '${variables.title}'`, ['Please try again']),
        'error',
        5000
      )
    }
  })

  const deleteBlogMutation = useMutation({
    mutationFn: ({ id }) => blogService.remove(id),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
      notify(
        createNotificationObject(`Blog '${variables.title}' removed!`, null),
        'success',
        3000
      )
    },
    onError: (_, variables) => {
      notify(
        createNotificationObject(`Error trying to delete blog '${variables.title}'`, ['Please try again']),
        'error',
        5000
      )
    }
  })

  const addCommentMutation = useMutation({
    mutationFn: ({ id, content }) => blogService.comment(id, content),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
      notify(
        createNotificationObject('Comment added!', null),
        'success',
        3000
      )
    },
    onError: () => {
      notify(
        createNotificationObject('Error trying to add comment', ['Please try again']),
        'error',
        5000
      )
    }
  })

  return {
    blogs: result.data ?? [],
    status: {
      isPending: result.isPending,
      isError: result.isError,
      error: result.error,
    },
    addBlog: (content) => createBlogMutation.mutateAsync(content),
    likeBlog: (id, title, content) => likeBlogMutation.mutateAsync({ id, title, content }),
    deleteBlog: (id, title) => deleteBlogMutation.mutateAsync({ id, title }),
    addComment: (id, content) => addCommentMutation.mutateAsync({ id, content })
  }
}
