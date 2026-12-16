const pingRouter = require('express').Router()

pingRouter.get('/', async (request, response) => {
  response.json({ message: 'pong', time: new Date().toISOString() })
})

module.exports = pingRouter
