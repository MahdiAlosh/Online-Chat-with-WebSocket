import { createServer } from "http"
import { Server } from "socket.io"

const httpServer = createServer()
const io = new Server(httpServer, {
  cors: {
    origin: process.env.NODE_ENV === "production" ? false : ["http://localhost:5500", "http://127.0.0.1:5500"] 
  }
})

io.on('connection', socket => {
  console.log(`User ${socket.id} connected`)
  socket.on('sendMessage', data => {
    console.log('Message: ',data)
    io.emit('receiveMessage', `${socket.id.substring(0,5)}: ${data}`)
  })

  socket.on('set username', username => {
    const isValid = handleUsername(socket, username);
    if (!isValid) {
      socket.emit('show username', 'Invalid username');
      return;
    }
      console.log('User: ' ,username);
      io.emit('show username', username)
  })
})

httpServer.listen(3000, () => {
  console.log('listening on port 3000')
})

function handleUsername(socket, userName) {
  const usernamePattern = /^[a-zA-Z][a-zA-Z0-9_]*$/;
  if (typeof userName !== 'string') {
    return false;
  }
  const trimmedUsername = userName.trim();
  console.log('Username: ', trimmedUsername);
  if (!usernamePattern.test(trimmedUsername)) {
    console.log('Username must start with a letter and contain only letters, numbers and underscores.');
    return false;
  }
  socket.data.username = trimmedUsername;
  return true;
}
