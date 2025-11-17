require('dotenv').config()
const express = require('express')
const { sequelize, Track } = require('./database/setup')

const app = express()
app.use(express.json())

app.get('/api/tracks', async (req, res) => {
  const tracks = await Track.findAll()
  res.json(tracks)
})

app.get('/api/tracks/:id', async (req, res) => {
  const track = await Track.findByPk(req.params.id)
  if (track) {
    res.json(track)
  } else {
    res.status(404).json({ error: 'Track not found' })
  }
})

app.post('/api/tracks', async (req, res) => {
  const { songTitle, artistName, albumName, genre } = req.body
  if (!songTitle || !artistName || !albumName || !genre) {
    return res.status(400).json({ error: 'Missing required fields' })
  }
  const track = await Track.create(req.body)
  res.status(201).json(track)
})

app.put('/api/tracks/:id', async (req, res) => {
  const track = await Track.findByPk(req.params.id)
  if (!track) {
    return res.status(404).json({ error: 'Track not found' })
  }
  await track.update(req.body)
  res.json(track)
})

app.delete('/api/tracks/:id', async (req, res) => {
  const track = await Track.findByPk(req.params.id)
  if (!track) {
    return res.status(404).json({ error: 'Track not found' })
  }
  await track.destroy()
  res.json({ message: 'Track deleted' })
})

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000')
})
