import { useQuery } from '@tanstack/react-query'

import userService from '../services/users'

export const useUsers = () => {
  const result = useQuery({
    queryKey: ['users'],
    queryFn: userService.getAll,
    retry: false,
  })

  return {
    users: result.data ?? [],
    status: {
      isPending: result.isPending,
      isError: result.isError,
      error: result.error,
    }
  }
}
