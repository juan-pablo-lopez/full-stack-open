export const createNotificationObject = (intro, details) => {
  return {
    intro: intro,
    details: details,
  }
}

const capitalize = (text) => {
  if (text.toLowerCase() === 'url') return 'URL'

  return text.charAt(0).toUpperCase() + text.slice(1)
}

export const formatError = (error) => {
  // Required field
  let match = error.match(/^Path `(.+)` is required\.$/)

  if (match) {
    return `${capitalize(match[1])} is required`
  }

  // Minimum length
  match = error.match(
    /^Path `(.+)` \(`.*`, length \d+\) is shorter than the minimum allowed length \((\d+)\)\.$/
  )

  if (match) {
    return `${capitalize(match[1])} must have at least ${match[2]} characters`
  }

  // Unknown error: return original message
  return error
}
