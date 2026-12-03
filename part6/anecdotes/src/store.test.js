import { describe, it, expect, beforeEach, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'

vi.mock('./services/anecdotes', () => ({
  default: {
    all: vi.fn()
  }
}))

import service from './services/anecdotes'
import useAnecdoteStore, { useAnecdotes, useAnecdotesActions } from './store'

beforeEach(() => {
  useAnecdoteStore.setState({
    anecdotes: [],
    filter: ''
  })
  vi.clearAllMocks()
})

describe('Anecdotes Store', () => {

  // Test for exercise 3.14: Anecdotes, Step 11
  it('Initialize loads records from service', async () => {
    const mockAnecdotes = [
      {
        id: 1,
        content: 'If it hurts, do it more often',
        votes: 12
      },
      {
        id: 2,
        content: 'Adding manpower to a late software project makes it later!',
        votes: 15
      },
      {
        id: 3,
        content: 'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
        votes: 10
      }
    ]
    service.all.mockResolvedValue(mockAnecdotes)

    const { result } = renderHook(() => useAnecdotesActions())

    await act(async () => {
      await result.current.initialize()
    })

    const { result: anecdotesResult } = renderHook(() => useAnecdotes())
    expect(anecdotesResult.current).toEqual(mockAnecdotes)
  })

})