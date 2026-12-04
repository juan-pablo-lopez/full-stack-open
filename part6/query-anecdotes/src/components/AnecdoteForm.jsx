import { useAnecdotes } from '../hooks/useAnecdotes'

const AnecdoteForm = () => {
  const { addAnecdoteToServer } = useAnecdotes()

  const onCreate = async (event) => {
    event.preventDefault()
    const content = event.target.anecdote.value

    try {
      await addAnecdoteToServer(content)
      event.target.reset()
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div>
      <h3>create new</h3>
      <form onSubmit={onCreate}>
        <input name="anecdote" />
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm