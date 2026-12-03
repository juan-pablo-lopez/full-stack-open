import { create } from 'zustand'
import anecdoteService from './services/anecdotes'

const processVote = (state, votedAnecdoteId, updatedVotedAnecdote) => {
  console.log("Processing vote for id:", votedAnecdoteId)
  const updatedAnecdotes = state.anecdotes.map(
    anecdote => anecdote.id === votedAnecdoteId
      ? updatedVotedAnecdote
      : anecdote
  )

  const isNewMaximum = updatedVotedAnecdote.votes > state.maxValue
  const maxValue = isNewMaximum ? updatedVotedAnecdote.votes : state.maxValue
  const maxVoted = isNewMaximum ? votedAnecdoteId : state.maxVoted

  return {
    anecdotes: updatedAnecdotes,
    maxValue,
    maxVoted
  }
}

const processRemove = (state, removedAnecdoteId) => {
  console.log("Removing anecdote with id:", removedAnecdoteId)
  const updatedAnecdotes = state.anecdotes.filter(
    anecdote => anecdote.id !== removedAnecdoteId
  )

  return {
    ...state,
    anecdotes: updatedAnecdotes
  }
}

const useAnecdoteStore = create((set, get) => ({
  anecdotes: [],
  maxValue: 0,
  maxVoted: -1,
  filter: '',
  actions: {
    initialize: async () => {
      console.log("Retrieving all anecdotes")
      const anecdotes = await anecdoteService.all()
      set(() => ({ anecdotes })) 
    },
    add: async (content) => {
      console.log("Adding anecdote:", content)
      const newAnecdote = await anecdoteService.create(content)
      set(state => ({ anecdotes: state.anecdotes.concat(newAnecdote) }))
    },
    vote: async (selected) => {
      const anecdote = get().anecdotes.find(a => a.id === selected)
      const updatedVotedAnecdote = await anecdoteService.vote(anecdote)

      set(state => processVote(state, selected, updatedVotedAnecdote))
    },
    remove: async (selected) => {
      await anecdoteService.remove(selected)
      set(state => processRemove(state, selected))
    },
    setFilter: value => set(() => ({ filter: value }))
  }
}))

export const useAnecdotes = () => {
  const anecdotes = useAnecdoteStore((state) => state.anecdotes)
  const filter = useAnecdoteStore((state) => state.filter)

  return anecdotes.filter(a => a.content.indexOf(filter) !== -1)
}

export const useAnecdotesActions = () => useAnecdoteStore((state) => state.actions)
export default useAnecdoteStore

const useNotificationsStore = create((set) => ({
  notification: '',
  actions: {
    setNotification: value => set(() => ({
      notification: value
    }))
  }
}))

export const useNotifications = () => useNotificationsStore((state) => state.notification)
export const useNotificationsActions = () => useNotificationsStore((state) => state.actions)
