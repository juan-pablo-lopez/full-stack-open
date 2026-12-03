import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'
import { act, cleanup, screen, render, renderHook } from '@testing-library/react'

vi.mock('../services/anecdotes', () => ({
  default: {
    all: vi.fn(),
    create: vi.fn(),
    vote: vi.fn(),
    remove: vi.fn()
  }
}))

import service from '../services/anecdotes'
import useAnecdoteStore, { useAnecdotesActions } from '../store'
import AnecdoteList from './AnecdoteList'

beforeEach(() => {
  useAnecdoteStore.setState({
    anecdotes: [],
    filter: ''
  })
  vi.clearAllMocks()
})

afterEach(() => {
  cleanup()
})

describe('Anecdotes Store', () => {

  // Test for exercise 3.15: Anecdotes, Step 12
  it('Returned records are sorted by votes (DESC)', async () => {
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

    useAnecdoteStore.setState({
      anecdotes: mockAnecdotes,
      filter: ''
    })

    render(<AnecdoteList />)

    const anecdotes = screen.getAllByTestId('anecdote')
    expect(anecdotes.map(a => a.textContent)).toEqual([
      'Adding manpower to a late software project makes it later!',
      'If it hurts, do it more often',
      'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.'
    ])
  })

  // Test for exercise 3.16: Anecdotes, Step 13
  it('Returned records are filtered', async () => {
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

    useAnecdoteStore.setState({
      anecdotes: mockAnecdotes,
      filter: ''
    })

    await act(async () => {
      await useAnecdoteStore.getState().actions.setFilter('it ')
    })

    render(<AnecdoteList />)

    const filteredAnecdotes = screen.getAllByTestId('anecdote')
    expect(filteredAnecdotes.map(a => a.textContent)).toEqual([
      'Adding manpower to a late software project makes it later!',
      'If it hurts, do it more often'
    ])
  })

  // Test for exercise 3.17: Anecdotes, Step 14
  it('Voting for an anecdote increases its votes and resorts the list', async () => {
    const mockAnecdotes = [
      {
        id: 1,
        content: 'If it hurts, do it more often',
        votes: 10
      },
      {
        id: 2,
        content: 'Adding manpower to a late software project makes it later!',
        votes: 12
      },
      {
        id: 3,
        content: 'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
        votes: 9
      }
    ]
    const votedAnecdoteStep1 = {
      id: 3,
      content: 'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
      votes: 10
    }
    const votedAnecdoteStep2 = {
      id: 3,
      content: 'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
      votes: 11
    }
    service.all.mockResolvedValue(mockAnecdotes)
    service.vote
      .mockResolvedValueOnce(votedAnecdoteStep1)
      .mockResolvedValueOnce(votedAnecdoteStep2)

    const { result } = renderHook(() => useAnecdotesActions())

    await act(async () => {
      await result.current.initialize()
      await result.current.vote(3)
      await result.current.vote(3)
    })

    expect(useAnecdoteStore.getState().anecdotes.find(a => a.id === 3).votes).toBe(11)

    render(<AnecdoteList />)

    const filteredAnecdotes = screen.getAllByTestId('anecdote')
    expect(filteredAnecdotes.map(a => a.textContent)).toEqual([
      'Adding manpower to a late software project makes it later!',
      'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
      'If it hurts, do it more often'
    ])
  })
})