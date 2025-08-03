const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World! This is shivansh')
})

app.get('/twitter', (req, res) => {
    res.send('Shivanshdotcom')
})

app.get('/login', (req, res) => {
    res.send('<h1>Please login at findhome</h1>')
})

app.get('/youtube', (req, res) => {
    res.send('<h2>Hello shivansh just for fun!</h2>')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
