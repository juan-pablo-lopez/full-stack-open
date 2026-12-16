let PORT = process.env.PORT || 3001

console.log(process.env.MONGODB_URI)

let MONGODB_URI = process.env.NODE_ENV === 'test' ? process.env.TEST_MONGODB_URI : process.env.MONGODB_URI
let MONGODB_URI_WITH_PASSWORD = MONGODB_URI.replace('${password}', process.env.MONGODB_PWD)

module.exports = { MONGODB_URI, MONGODB_URI_WITH_PASSWORD, PORT }
