/** @type {import("socket.io-client").Socket} */
const socket = io('ws://127.0.0.1:3000')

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

