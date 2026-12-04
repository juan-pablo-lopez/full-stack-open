import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { all, create } from '../requests/anecdotes'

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

  return {
    anecdotes: result.data,
    status: {
      isPending: result.isPending,
      isError: result.isError,
      error: result.error
    },
    addAnecdoteToServer: (content) => createAnecdoteMutation.mutate(content)
  }
}