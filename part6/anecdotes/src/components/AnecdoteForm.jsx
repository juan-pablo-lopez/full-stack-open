import { useAnecdotesActions } from "../store"

const AnecdoteForm = () => {
  const anecdotesActions = useAnecdotesActions()

  const addAnecdote = (e) => {    
    e.preventDefault()    
    const content = e.target.anecdoteContent.value  
    anecdotesActions.add(content)
    e.target.reset()  
  }

  return (
    <>
      <h2>Create New</h2>
      <form onSubmit={addAnecdote}>
        <div>
          <input name="anecdoteContent" />
        </div>
        <button>create</button>
      </form>
    </>
  )
}

export default AnecdoteForm