/** @type {import("socket.io-client").Socket} */

const socket = io('ws://127.0.0.1:3000');
const statusText = document.getElementById('status');
const dot = document.getElementById('dot');
const sendBtn = document.querySelector('#send');
const createBtn = document.querySelector('#create');
const input = document.querySelector('#user-input');
const errorMsg = document.querySelector('#error-message-user');
const inputText = document.querySelector('#text-input');
const errorMsgField = document.querySelector('#error-message-field');
let isUsernameSet = false;


statusText.textContent = 'Connecting...';
dot.style.backgroundColor = '#a9a9a9';
sendBtn.disabled = true;
createBtn.disabled = true;


setTimeout(() => {
  updateConnectionStatus()
  socket.on('connect', updateConnectionStatus);
  socket.on('disconnect', updateConnectionStatus);
  socket.on('connect_error', updateConnectionStatus);
}, 1500)

function updateConnectionStatus() {
  /**
   * function to update the connection status of the socket 
   * and update the UI accordingly
   */
  if (socket.connected) {
    statusText.textContent = 'Connected!';
    dot.style.backgroundColor = '#21b40b';
    
    createBtn.disabled = isUsernameSet;
    sendBtn.disabled = !isUsernameSet;
    input.disabled = isUsernameSet;
  } else {
    statusText.textContent = 'Disconnected!';
    dot.style.backgroundColor = 'red';
    
    createBtn.disabled = true;
    sendBtn.disabled = true;
    input.disabled = true;
    isUsernameSet = false;
    document.querySelector('#user-name').textContent = ''; 
  }
}


function sendUsername(e) {
  e.preventDefault() // show name without reload the page
  
  if (input.value) {
    socket.emit('set username', input.value, (response) => {
    
      if (response.status === 'ok') {
        input.value = ''; // clear value from input field
        errorMsg.textContent = ''; // clear error message
        document.querySelector('#user-name').textContent = response.username;
        isUsernameSet = true;
        updateConnectionStatus();
      } else {
        errorMsg.textContent = response.message;
      }
    });
  }
}
document.querySelector('#username-form')
  .addEventListener('submit', sendUsername);


function sendMessage(e) {
  e.preventDefault() // show message without reload the page

  if (inputText.value) {
    socket.emit('sendMessage', inputText.value, (response) => {

      if (response.status == 'ok') {
        inputText.value = ''; // clear value from input field
        errorMsgField.textContent = ''; // clear error message
      } else {
        errorMsgField.textContent = response.message;
      }
    });
  }
  inputText.focus() // put focus back into input
}

// listen for messages
socket.on('receiveMessage', (username, data) => {

  const li = document.createElement('li');
  li.textContent = `${username}: ${data}`;
  document.querySelector('#messages').appendChild(li);
})

document.querySelector('#message-form')
  .addEventListener('submit', sendMessage);
