import { create } from 'zustand'

const anecdotesAtStart = [
  'If it hurts, do it more often',
  'Adding manpower to a late software project makes it later!',
  'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
  'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
  'Premature optimization is the root of all evil.',
  'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.'
]

const getId = () => (100000 * Math.random()).toFixed(0)

const processVote = (state, votedAnecdoteId) => {
  console.log("Processing vote for id: ", votedAnecdoteId)
  const votedAnecdote = state.anecdotes.find(a => a.id === votedAnecdoteId)
  const votedAnecdoteNewVotes = votedAnecdote.votes + 1
  const updatedVotedAnecdote = {
    ...votedAnecdote,
    votes: votedAnecdote.votes + 1
  }

  const updatedAnecdotes = state.anecdotes.map(anecdote => anecdote.id === updatedVotedAnecdote.id ? updatedVotedAnecdote : anecdote)

  const isNewMaximum = votedAnecdoteNewVotes > state.maxValue
  const maxValue = isNewMaximum ? votedAnecdoteNewVotes : state.maxValue
  const maxVoted = isNewMaximum ? votedAnecdoteId : state.maxVoted

  const updatedState = {
    anecdotes: updatedAnecdotes,
    maxValue: maxValue,
    maxVoted: maxVoted
  }

  return updatedState
}

const addAnecdote = (state, content) => {
  console.log("Adding anecdote")
  const newAnecdote = asObject(content)

  const updatedState = {
    ...state,
    anecdotes: state.anecdotes.concat(newAnecdote)
  }

  return updatedState
}

const asObject = anecdote => ({
  content: anecdote,
  id: getId(),
  votes: 0
})

const useAnecdoteStore = create((set) => ({
  anecdotes: anecdotesAtStart.map(asObject),
  maxValue: 0,
  maxVoted: -1,
  filter: '',
  actions: {
    vote: (selected) => set(state => processVote(state, selected)),
    add: (content) => set(state => addAnecdote(state, content)),
    setFilter: value => set(() => ({ filter: value }))
  }
}))

export const useAnecdotes = () => {
  const anecdotes = useAnecdoteStore((state) => state.anecdotes)
  const filter = useAnecdoteStore((state) => state.filter)

  return anecdotes.filter(a => a.content.indexOf(filter) != -1)
}

export const useAnecdotesActions = () => useAnecdoteStore((state) => state.actions)
