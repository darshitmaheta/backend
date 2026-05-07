require('dotenv').config()

const express = require('express')
const port = process.env.PORT
const app = express()


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
  res.send('https://www.youtube.com/watch?v=pOV4EjUtl70&t=813s')
})

app.get('/login', (req, res) => {
  res.send('Login page')
})

app.get('/youtube', (req, res) => {
  res.send('<h2>Youtube page</h2>')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})