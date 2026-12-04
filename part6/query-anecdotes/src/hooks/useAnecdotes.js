import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { all, create, vote } from '../requests/anecdotes'

export const useAnecdotes = () => {
  const queryClient = useQueryClient()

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
    addAnecdoteToServer: (content) => createAnecdoteMutation.mutate(content),
    vote: (anecdote) => voteAnecdoteMutation.mutate(anecdote)
  }
}