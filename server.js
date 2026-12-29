const path = require('path')
const express = require('express')

const app = express()
const http = require('http').createServer(app)
const io = require('socket.io')(http)

const PORT = process.env.PORT || 8000

app.use(express.static(path.join(__dirname, 'public')))

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'))
})

io.on('connection', (socket) => {
    // send each message to everyone except the person who wrote it
    socket.on('message', (msg) => {
        if (typeof msg?.user !== 'string' || typeof msg?.message !== 'string') return
        socket.broadcast.emit('message', {
            user: msg.user.slice(0, 50),
            message: msg.message.slice(0, 2000),
        })
    })
})

http.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})
