import { useFeedbackButtons } from "../store"

const Buttons = () => {
  const { goodFeedback, neutralFeedback, badFeedback } = useFeedbackButtons()

  return (
    <div>
      <h2>Leave your feedback:</h2>
      <button onClick={goodFeedback}>Good</button>
      <button onClick={neutralFeedback}>Neutral</button>
      <button onClick={badFeedback}>Bad</button>
    </div>
  )
}

export default Buttons
