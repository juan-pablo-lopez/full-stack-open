const baseUrl = 'http://localhost:3001/anecdotes'

const all = async () => {
  const response = await fetch(baseUrl)

  if (!response.ok) {
    throw new Error('Failed to fetch anecdotes')
  }

  return await response.json()
}

const create = async (content) => {
  const payload = JSON.stringify({ content: content, votes: 0 })

  const options = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: payload
  }

  const response = await fetch(baseUrl, options)
  
  if (!response.ok) {
    throw new Error('Failed to create anecdote')
  }
  
  return await response.json()
}

const vote = async (anecdote) => {
  const payload = JSON.stringify({
    votes: anecdote.votes + 1
  })

  const options = {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: payload
  }

  const response = await fetch(`${baseUrl}/${anecdote.id}`, options)

  if (!response.ok) {
    throw new Error(`Failed to vote for '${anecdote.content}' anecdote`)
  }

  return await response.json()
}

const remove = async (id) => {
  const options = {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' }
  }

  const response = await fetch(`${baseUrl}/${id}`, options)

  if (!response.ok) {
    throw new Error('Failed to remove anecdote')
  }
}

export default { all, create, vote, remove }