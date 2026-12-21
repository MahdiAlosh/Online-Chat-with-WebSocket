
const socket = new WebSocket('ws://localhost:3000')

function sendMessage(e) {
  e.preventDefault() // show message without reload the page
  const input = document.querySelector('input')
  if (input.value) {
    socket.send(input.value)
    input.value = '' // clear value from input field
  }
  input.focus() // put focus back into input
}

document.querySelector('form')
  .addEventListener('submit', sendMessage)

// listen for messages
socket.addEventListener('message', ({ data }) => {
  // event is an object => we could destuckture object => f. e. event.data
  const li = document.createElement('li')
  li.textContent = data
  document.querySelector('ul').appendChild(li)
})

