const baseUrl = 'http://localhost:3001/anecdotes'

export const all = async () => {
  const response = await fetch(baseUrl)

  if (!response.ok) {
    throw new Error('Failed to fetch anecdotes')
  }

  return await response.json()
}

export const create = async (content) => {
  if (content.length < 5) {
    throw new Error('Failed to create anecdote: 5 character minimum length is required.')
  }

  const payload = {
    content: content,
    votes: 0
  }

  const options = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  }
 
  const response = await fetch(baseUrl, options)
 
  if (!response.ok) {
    throw new Error('Failed to create anecdote')
  }
 
  return await response.json()
}

export const vote = async (anecdote) => {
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
