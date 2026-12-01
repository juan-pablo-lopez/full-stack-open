import { create } from 'zustand'
import { useShallow } from "zustand/react/shallow"

const updateFeedback = (state, type) => {
  const feedback = {
    good: state.good,
    neutral: state.neutral,
    bad: state.bad,
  }

  feedback[type] += 1

  const all = feedback.good + feedback.neutral + feedback.bad

  return {
    ...feedback,
    all,
    average: (feedback.good - feedback.bad) / all,
    positive: (feedback.good / all) * 100,
  }
}

const useFeedbackStore = create(set => ({
  good: 0,
  neutral: 0,
  bad: 0,
  all: 0,
  average: 0,
  positive: 0,
  actions: {
    goodFeedback: () => set(state => updateFeedback(state, 'good')),
    neutralFeedback: () => set(state => updateFeedback(state, 'neutral')),
    badFeedback: () => set(state => updateFeedback(state, 'bad'))
  }
}))

export const useFeedback = () => useFeedbackStore(
  useShallow(state => {
    const all = state.good + state.neutral + state.bad

    return {
      good: state.good,
      neutral: state.neutral,
      bad: state.bad,
      all,
      average: all === 0 ? 0 : (state.good - state.bad) / all,
      positive: all === 0 ? 0 : (state.good / all) * 100
    }
  })
)

export const useFeedbackButtons = () => useFeedbackStore(state => state.actions)
