/** @type {import("socket.io-client").Socket} */

const socket = io('ws://127.0.0.1:3000');
const statusText = document.getElementById('status');
const dot = document.getElementById('dot');
const sendBtn = document.querySelectorAll('#send, #create');

statusText.textContent = 'Connecting...';
dot.style.backgroundColor = '#a9a9a9';
sendBtn.forEach(btn => btn.disabled = true);

setTimeout(() => {
  updateConnectionStatus()
  socket.on('connect', updateConnectionStatus);
  socket.on('disconnect', updateConnectionStatus);
  socket.on('connect_error', updateConnectionStatus);
}, 1500)

function updateConnectionStatus() {
  /**
   * function to update the connection status of the socket and update the UI accordingly
   */
  if (socket.connected) {
    statusText.textContent = 'Connected!';
    dot.style.backgroundColor = '#21b40b';
    sendBtn.forEach(btn => btn.disabled = false);
  } else {
    statusText.textContent = 'Disconnected!';
    dot.style.backgroundColor = 'red';
    sendBtn.forEach(btn => btn.disabled = true);
  }
}

function sendMessage(e) {
  e.preventDefault() // show message without reload the page
  const input = document.querySelector('#text-input');
  if (input.value) {
    socket.emit('sendMessage', input.value);
    input.value = ''; // clear value from input field
  }
  input.focus() // put focus back into input
}
document.querySelector('#message-form')
  .addEventListener('submit', sendMessage);

// listen for messages
socket.on('receiveMessage', (data) => {
  const li = document.createElement('li');
  li.textContent = data;
  document.querySelector('#messages').appendChild(li);
})

function sendUsername(e) {
  e.preventDefault() // show name without reload the page
  
  const input = document.querySelector('#user-input');
  const errorMsg = document.querySelector('#error-message');
  
  if (input.value) {
    socket.emit('set username', input.value, (response) => {
      console.log('Response from server: ', response.status);
      
      if (response.status === 'ok') {
        input.value = ''; // clear value from input field
        errorMsg.textContent = ''; // clear error message
        // alert(response.message);
        errorMsg.textContent = response.message;
        
        // const userName = document.createElement('li')
        document.querySelector('#user-name').textContent = response.user;
      } else {
        errorMsg.textContent = response.message;
      }
    });
  }
}
document.querySelector('#username-form')
  .addEventListener('submit', sendUsername);

