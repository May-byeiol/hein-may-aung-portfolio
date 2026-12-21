import { createServer } from 'node:http'
import { Readable } from 'node:stream'
import { POST } from './api/chat.js'

createServer(async (req, res) => {
  if (req.method !== 'POST' || req.url !== '/api/chat') {
    res.writeHead(404).end()
    return
  }

  try {
    const request = new Request('http://127.0.0.1:3001/api/chat', {
      method: 'POST',
      headers: req.headers,
      body: Readable.toWeb(req),
      duplex: 'half',
    })

    const response = await POST(request)
    res.writeHead(response.status, Object.fromEntries(response.headers))
    res.end(await response.text())
  } catch (error) {
    console.error('Local chat server error', error.message)
    res.writeHead(500, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ error: 'The local chat server encountered an error.' }))
  }
}).listen(3001, '127.0.0.1', () => {
  console.log('Chat API running on http://127.0.0.1:3001')
})