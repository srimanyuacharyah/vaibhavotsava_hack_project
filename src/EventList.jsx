import React, { useState } from 'react'
import EventDetail from './EventDetail'

function EventItem({e, onOpen}){
  return (
    <div className="event">
      <div className="event-info">
        <h3>{e.title}</h3>
        <p>{e.time} — {e.venue}</p>
      </div>
      <div>
        <button onClick={()=>onOpen(e)}>Details</button>
        <button style={{marginLeft:8}} onClick={()=>alert('Registered for '+e.title)}>Register</button>
      </div>
    </div>
  )
}

export default function EventList({events}){
  const [selected, setSelected] = useState(null)

  return (
    <div>
      <h2>Schedule</h2>
      {events.map(e=> <EventItem key={e.id} e={e} onOpen={setSelected} />)}
      <EventDetail event={selected} onClose={()=>setSelected(null)} />
    </div>
  )
}
