import React, { useState, useEffect } from 'react'
import NotificationSimulator from './NotificationSimulator'
import EventList from './EventList'
import AdminPanel from './AdminPanel'

export default function App(){
  const [events] = useState([
    { id:1, title:'Opening Ceremony', time:'10:00 AM', venue:'Main Stage' },
    { id:2, title:'Coding Workshop', time:'12:00 PM', venue:'Hall A' },
    { id:3, title:'Music Performance', time:'04:00 PM', venue:'Open Grounds' }
  ])

  useEffect(()=>{
    document.title = 'Vaibhavotsava — Prototype'
  }, [])

  return (
    <div className="container">
      <header>
        <h1>Vaibhavotsava — Hackathon Prototype</h1>
        <p className="lead">Event schedule, registration mock, and notification simulator</p>
      </header>

      <main>
        <section className="left">
          <EventList events={events} />
        </section>
        <aside className="right">
          <AdminPanel />
          <NotificationSimulator />
        </aside>
      </main>

      <footer>
        <small>Prototype — simulate push notifications (no Firebase)</small>
      </footer>
    </div>
  )
}
