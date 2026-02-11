import React, { useState, useEffect } from 'react'
import { showBrowserNotification } from './notifications'

export default function NotificationSimulator(){
  const [title, setTitle] = useState('Welcome to Vaibhavotsava')
  const [body, setBody] = useState('Tap to see event details and join live.')
  const [log, setLog] = useState([])

  useEffect(()=>{
    // request permission on load so demo works smoothly
    if('Notification' in window && Notification.permission === 'default'){
      Notification.requestPermission()
    }
  }, [])

  function send(){
    showBrowserNotification(title, body)
    const entry = { time: new Date().toLocaleTimeString(), title, body }
    setLog(l=>[entry, ...l].slice(0,10))
  }

  return (
    <div>
      <h2>Notification Simulator</h2>
      <p className="muted">Compose a message and simulate how it appears to users.</p>

      <label>Title
        <input value={title} onChange={e=>setTitle(e.target.value)} />
      </label>
      <label>Body
        <textarea value={body} onChange={e=>setBody(e.target.value)} rows={3} />
      </label>
      <div className="row">
        <button onClick={send}>Send (simulate)</button>
      </div>

      <h3>Recent Simulations</h3>
      <ul className="log">
        {log.map((l,i)=>(
          <li key={i}><strong>{l.title}</strong><div className="muted">{l.time}</div><div>{l.body}</div></li>
        ))}
      </ul>
    </div>
  )
}
