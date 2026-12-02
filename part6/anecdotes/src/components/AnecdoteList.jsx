import { useAnecdotes, useAnecdotesActions } from "../store"
import Filter from "./Filter"

const AnecdoteList = () => {
  const anecdotes = useAnecdotes().toSorted((a, b) => b.votes - a.votes)
  const anecdotesActions = useAnecdotesActions()

  const vote = (id) => {
    anecdotesActions.vote(id)
  }

  return (
    <>
      <Filter />
      <h2>Anecdotes</h2>
      {anecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => vote(anecdote.id)}>vote</button>
          </div>
        </div>
      ))}
    </>
  )
}

export default AnecdoteList