import { io } from 'socket.io-client'

// Use socket URL from environment (for ngrok/production)
// Fallback to localhost for development
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:8080'

let socket = null

export const getSocket = () => {
  if (!socket) {
    socket = io(SOCKET_URL, {
      autoConnect: false,
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
      auth: (cb) => {
        const token = localStorage.getItem('accessToken')
        if (token) {
          cb({ token })
        } else {
          cb({})
        }
      }
    })
  }
  return socket
}

export const connectSocket = () => {
  const sock = getSocket()
  if (!sock.connected && !sock.connecting) {
    sock.connect()
    console.log('🔌 Socket connecting...')
  }
}

export const disconnectSocket = () => {
  const sock = getSocket()
  if (sock.connected) {
    sock.disconnect()
    console.log('❌ Socket disconnected')
  }
}

export const isSocketConnected = () => {
  const sock = getSocket()
  return sock && sock.connected
}

export default getSocket()
