import { useAnecdotesActions } from "../store"

const Filter = () => {
  const { setFilter } = useAnecdotesActions()

  const handleChange = (event) => {
    setFilter(event.target.value)
  }

  return (
    <div style={{ marginBottom: 10 }}>
      Filter <input data-testid="filter" onChange={handleChange} />
    </div>
  )
}

export default Filter