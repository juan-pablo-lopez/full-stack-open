import { useAnecdotes, useAnecdotesActions } from "./store"

const App = () => {
  const anecdotes = useAnecdotes()
  const anecdotesActions = useAnecdotesActions()

  const addAnecdote = (e) => {    
    e.preventDefault()    
    const content = e.target.anecdoteContent.value  
    anecdotesActions.add(content)
    e.target.reset()  
  }

  const vote = (id) => {
    console.log("Vote", id)
    anecdotesActions.vote(id)
  }

  return (
    <div>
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
      <h2>create new</h2>
      <form onSubmit={addAnecdote}>
        <div>
          <input name="anecdoteContent" />
        </div>
        <button>create</button>
      </form>
    </div>
  )
}

export default App
