const AnecdoteList = ({ anecdotes }) => (
  <div>
    <h2>Anecdotes</h2>
    <ul>
      {
        anecdotes.map(anecdote => {
          return (<li key={anecdote.id}>{anecdote.content}</li>)
        })
      }
    </ul>
  </div>
)

export default AnecdoteList
