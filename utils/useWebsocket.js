import { useEffect, useState } from 'react'

export default function useWebsocket(){
  const [ws, setWs] = useState(null)

  useEffect(()=>{
    const base = process.env.NEXT_PUBLIC_WS_BASE || process.env.NEXT_PUBLIC_API_BASE?.replace('http','ws') || 'ws://localhost:3000/api/v1/ws'
    try{
      const socket = new WebSocket(base)
      socket.onopen = ()=> console.log('ws open')
      socket.onclose = ()=> console.log('ws closed')
      setWs(socket)
      return ()=> socket.close()
    }catch(e){
      console.warn('ws err', e)
    }
  },[])

  return ws
}
