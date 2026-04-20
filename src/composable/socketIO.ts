import { io } from 'socket.io-client'


export function useSocket(namespace: string) {
  // el path por defecto es '/socket.io'
  const socket = io('http://localhost:3000/' + namespace, {
    transports: ['websocket'],
    autoConnect: true,
  })

  return socket
}
