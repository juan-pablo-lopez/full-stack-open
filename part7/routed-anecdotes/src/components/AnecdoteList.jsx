import { useAnecdotes } from '../hooks'

const AnecdoteList = () => {
  const { anecdotes, deleteAnecdote } = useAnecdotes()

  const handleRemove = async (id) => {
    await deleteAnecdote(id)
  }

  return (
    <div>
      <h2>Anecdotes</h2>
      <ul>
        {
          anecdotes.map(anecdote => {
            return (<li key={anecdote.id}>{anecdote.content} <button onClick={() => handleRemove(anecdote.id)}>delete</button></li>)
          })
        }
      </ul>
    </div>
  )
}

export default AnecdoteList
