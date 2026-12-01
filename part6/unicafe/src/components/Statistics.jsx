import { useFeedback } from "../store"

const Statistics = () => {
  const { good, neutral, bad, all, average, positive } = useFeedback()
  
  return (
    <div>
      <h2>Statistics</h2>
      <table>
        <tbody>
          <tr><td>Good</td><td>{good}</td></tr>
          <tr><td>Neutral</td><td>{neutral}</td></tr>
          <tr><td>Bad</td><td>{bad}</td></tr>
          <tr><td>All</td><td>{all}</td></tr>
          <tr><td>Average</td><td>{average}</td></tr>
          <tr><td>Positive</td><td>{positive}</td></tr>
        </tbody>
      </table>
    </div>
  )
}

export default Statistics
