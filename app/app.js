/** @type {import("socket.io-client").Socket} */

const socket = io('ws://127.0.0.1:3000')
const statusText = document.getElementById('status')
const dot = document.getElementById('dot')
const sendBtn = document.getElementById('send')

statusText.textContent = 'Connecting...'
dot.style.backgroundColor = '#a9a9a9'
sendBtn.disabled = true

setTimeout(() => {
  updateConnectionStatus()
  socket.on('connect', updateConnectionStatus)
  socket.on('disconnect', updateConnectionStatus)
  socket.on('connect_error', updateConnectionStatus)
}, 1500)

function updateConnectionStatus() {

  if (socket.connected) {
    statusText.textContent = 'Connected!'
    dot.style.backgroundColor = '#21b40b'
    sendBtn.disabled = false
  } else {
    statusText.textContent = 'Disconnected!'
    dot.style.backgroundColor = 'red'
    sendBtn.disabled = true
  }
}

function sendMessage(e) {
  e.preventDefault() // show message without reload the page
  const input = document.querySelector('input')
  if (input.value) {
    socket.emit('message', input.value)
    input.value = '' // clear value from input field
  }
  input.focus() // put focus back into input
}

document.querySelector('form')
  .addEventListener('submit', sendMessage)

// listen for messages
socket.on('message', (data) => {
  const li = document.createElement('li')
  li.textContent = data
  document.querySelector('ul').appendChild(li)
})

