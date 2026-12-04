import { useQuery } from '@tanstack/react-query'
import { all } from '../requests/anecdotes'

export const useAnecdotes = () => {
  const result = useQuery({
    queryKey: ['anecdotes'],
    queryFn: all,
    refetchOnWindowFocus: false,
    retry: false
  })

  return {
    anecdotes: result.data,
    status: {
      isPending: result.isPending,
      isError: result.isError,
      error: result.error
    }
  }
}