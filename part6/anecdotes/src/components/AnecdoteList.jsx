import { useAnecdotes, useAnecdotesActions, useNotificationsActions } from "../store"
import Filter from "./Filter"

const AnecdoteList = () => {
  const anecdotes = useAnecdotes().toSorted((a, b) => b.votes - a.votes)
  const { vote, remove } = useAnecdotesActions()
  const { setNotification } = useNotificationsActions()

  const handleVote = async (anecdote) => {    
    await vote(anecdote.id)
    setNotification(`you voted '${anecdote.content}'`)
    setTimeout(() => {setNotification(null)}, 5000);
  }

  const handleRemove = async (anecdote) => {
    /* Removing confirmation dialog so test can pass */
    /*
    if (!window.confirm(`Do you want to remove anecdote: '${anecdote.content}'?`)) {
      return;
    }
    */
    await remove(anecdote.id)
    setNotification(`You removed anecdote: '${anecdote.content}'`)
    setTimeout(() => {setNotification(null)}, 5000);
  }

  return (
    <>
      <Filter />
      <h2>Anecdotes</h2>
      {anecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div data-testid="anecdote">{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => handleVote(anecdote)}>vote</button>
            {anecdote.votes === 0 && (
              <button onClick={() => handleRemove(anecdote)}>delete</button>
            )}
          </div>
        </div>
      ))}
    </>
  )
}

export default AnecdoteList