const socket = io()

const textarea = document.querySelector('#textarea')
const messageArea = document.querySelector('.message_area')
const brand = document.querySelector('.brand')
const sendBtn = document.querySelector('#send')

// ask for a name until the user enters one
let userName = ''
while (!userName) {
    userName = (prompt('Enter your name...') || '').trim()
}

const nameTag = document.createElement('b')
nameTag.classList.add('username')
nameTag.textContent = userName
brand.appendChild(nameTag)

// Enter sends the message, Shift + Enter adds a new line
textarea.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault()
        sendMessage(textarea.value)
    }
})

sendBtn.addEventListener('click', () => sendMessage(textarea.value))

function sendMessage(text) {
    const message = text.trim()
    if (!message) return

    const msg = { user: userName, message }
    appendMessage(msg, 'outgoing')
    textarea.value = ''
    scrollToBottom()
    socket.emit('message', msg)
}

// textContent keeps HTML typed by a user from running in other browsers
function appendMessage(msg, type) {
    const wrapper = document.createElement('div')
    wrapper.classList.add(type, 'message')

    const name = document.createElement('h4')
    name.textContent = msg.user

    const text = document.createElement('p')
    text.textContent = msg.message

    wrapper.append(name, text)
    messageArea.appendChild(wrapper)
}

socket.on('message', (msg) => {
    appendMessage(msg, 'incoming')
    scrollToBottom()
})

function scrollToBottom() {
    messageArea.scrollTop = messageArea.scrollHeight
}
