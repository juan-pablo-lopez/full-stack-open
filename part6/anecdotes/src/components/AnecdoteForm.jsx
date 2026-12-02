import { useAnecdotesActions, useNotificationsActions } from "../store"

const AnecdoteForm = () => {
  const { add } = useAnecdotesActions()
  const { setNotification } = useNotificationsActions()

  const addAnecdote = async (e) => {    
    e.preventDefault()    
    const content = e.target.anecdote.value
    await add(content)
    setNotification(`Adding anecdote: '${content}'`)
    setTimeout(() => {setNotification(null)}, 5000);
    e.target.reset()  
  }

  return (
    <>
      <h2>Create New</h2>
      <form onSubmit={addAnecdote}>
        <div>
          <input name="anecdote" />
        </div>
        <button>create</button>
      </form>
    </>
  )
}

export default AnecdoteForm