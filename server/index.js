import { createServer } from "http"
import { Server } from "socket.io"

const httpServer = createServer()
const io = new Server(httpServer, {
  cors: {
    origin: process.env.NODE_ENV === "production" ? false : ["http://localhost:5500", "http://127.0.0.1:5500"] 
  }
})

io.on('connection', socket => {

  socket.on('set username', (inputname, callback) => {
    const isValid = handleUsername(socket, inputname);

    if (!isValid) {
      callback({
        status: 'error',
        message: 'Username must start with a letter and contain only letters, numbers and underscores.'
      });
      return;
    }
    callback({
      status: 'ok',
      username: socket.data.username,
    });
  });
  
  socket.on('sendMessage', (data, callback) => {
    if (!socket.data.username) {
      callback ({
        status: 'error',
        message: 'Please set a username first!',
      });
      return;
    }

    io.emit('receiveMessage', socket.data.username, data)
    callback({
      status: 'ok',
    });
  });
});

httpServer.listen(3000, () => {
  console.log('listening on port 3000')
})

function handleUsername(socket, userName) {
  const usernamePattern = /^[a-zA-Z][a-zA-Z0-9_]*$/;
  if (typeof userName !== 'string') {
    return false;
  }
  const trimmedUsername = userName.trim();
  if (!usernamePattern.test(trimmedUsername)) {
    return false;
  }
  socket.data.username = trimmedUsername;
  return true;
}
