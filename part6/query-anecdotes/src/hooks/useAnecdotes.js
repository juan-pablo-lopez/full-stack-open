import { useContext } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { all, create, vote } from '../requests/anecdotes'
import NotificationContext from '../NotificationContext'

export const useAnecdotes = () => {
  const queryClient = useQueryClient()
  const { setNotificationMessage } = useContext(NotificationContext)

  const result = useQuery({
    queryKey: ['anecdotes'],
    queryFn: all,
    refetchOnWindowFocus: false,
    retry: false
  })

  const createAnecdoteMutation = useMutation({
    mutationFn: create,
    onSuccess: (newAnecdote) => {
      const anecdotes = queryClient.getQueryData(['anecdotes'])
      queryClient.setQueryData(['anecdotes'], anecdotes.concat(newAnecdote))
      setNotificationMessage(`Anecdote ${newAnecdote.content} created`)
      setTimeout(() => {setNotificationMessage(null)}, 5000)
    },
    onError: (error) => {
      setNotificationMessage(error.message)
      setTimeout(() => {setNotificationMessage(null)}, 5000)
    }
  })

  const voteAnecdoteMutation = useMutation({
    mutationFn: vote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['anecdotes'] })
    }
  })

  return {
    anecdotes: result.data,
    status: {
      isPending: result.isPending,
      isError: result.isError,
      error: result.error
    },
    addAnecdoteToServer: (content) => createAnecdoteMutation.mutateAsync(content),
    vote: (anecdote) => voteAnecdoteMutation.mutate(anecdote)
  }
}