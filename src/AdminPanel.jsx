import React, { useState } from 'react'
import { scheduleNotification } from './notifications'

export default function AdminPanel(){
  const [title, setTitle] = useState('Event starting soon')
  const [body, setBody] = useState('Join the Coding Workshop at Hall A')
  const [delay, setDelay] = useState(0)
  const [scheduled, setScheduled] = useState([])

  function schedule(){
    const id = scheduleNotification(title, body, Number(delay), ()=>{})
    const entry = { id, title, body, time: new Date(Date.now()+Number(delay)*1000).toLocaleTimeString() }
    setScheduled(s=>[entry, ...s].slice(0,10))
  }

  return (
    <div style={{marginBottom:12}}>
      <h3>Admin Panel (Mock)</h3>
      <label>Title
        <input value={title} onChange={e=>setTitle(e.target.value)} />
      </label>
      <label>Body
        <input value={body} onChange={e=>setBody(e.target.value)} />
      </label>
      <label>Delay (seconds)
        <input type="number" min="0" value={delay} onChange={e=>setDelay(e.target.value)} />
      </label>
      <div className="row">
        <button onClick={schedule}>Schedule Notification</button>
      </div>

      <h4>Upcoming</h4>
      <ul style={{paddingLeft:12}}>
        {scheduled.map(s=> (
          <li key={s.id}><strong>{s.title}</strong> — {s.time}</li>
        ))}
      </ul>
    </div>
  )
}
