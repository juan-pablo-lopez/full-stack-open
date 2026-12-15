import { BrowserRouter as Router, Routes, Route } from 'react-router'
import Menu from './components/Menu'
import AnecdoteList from './components/AnecdoteList'
import About from './components/About'
import Footer from './components/Footer'
import CreateNew from './components/CreateNew'
import { useAnecdotes } from './hooks'

const App = () => {
  const { anecdotes, addAnecdote } = useAnecdotes()

  const createNewAnecdote = async (anecdote) => {
    await addAnecdote(anecdote)
  }

  return (
    <Router>
      <div>
        <h1>Software anecdotes</h1>
        <Menu />
        <Routes>
          <Route path="/" element={<AnecdoteList anecdotes={anecdotes} />} />
          <Route path="/create" element={<CreateNew addAnecdote={createNewAnecdote} />} />
          <Route path="/about" element={<About />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App
