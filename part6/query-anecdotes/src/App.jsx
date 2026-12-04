import { useContext } from 'react'
import { useAnecdotes } from './hooks/useAnecdotes'

import AnecdoteForm from './components/AnecdoteForm'
import Notification from './components/Notification'
import NotificationContext from './NotificationContext'

const App = () => {
  const { anecdotes, status, vote } = useAnecdotes()
  const { setNotificationMessage } = useContext(NotificationContext)

  const handleVote = async (anecdote) => {
    await vote(anecdote)
    setNotificationMessage(`anecdote '${anecdote.content}' voted`)
    setTimeout(() => {setNotificationMessage(null)}, 5000)
  }

  if (status.isPending) {
    return (<>
      <div>Loading data ...</div>
      <div style={{ fontWeight: 'bold', padding: '10px' }}>Please wait</div>
    </>)
  }

  if (status.isError) {
    return (<>
      <div>anecdote service not available due to problems in server</div>
      <div style={{ fontWeight: 'bold', padding: '10px' }}>{status.error.message}</div>
    </>)
  }

  return (
    <div>
      <h3>Anecdote app</h3>

      <Notification />
      <AnecdoteForm />

      {anecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => handleVote(anecdote)}>vote</button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default App