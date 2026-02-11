import React, { useEffect, useRef } from 'react'

export default function EventDetail({event, onClose}){
  const closeRef = useRef(null)
  useEffect(()=>{
    if(!event) return
    const onKey = (e)=>{
      if(e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    // focus the close button for keyboard users
    closeRef.current?.focus()
    return ()=> window.removeEventListener('keydown', onKey)
  }, [event, onClose])

  if(!event) return null
  return (
    <div className="modal-backdrop" onClick={onClose} aria-hidden={!event}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="event-title" onClick={e=>e.stopPropagation()}>
        <h3 id="event-title">{event.title}</h3>
        <p><strong>When:</strong> {event.time}</p>
        <p><strong>Where:</strong> {event.venue}</p>
        <p className="muted">This is a prototype event detail view for hackathon demo.</p>
        <div style={{textAlign:'right'}}>
          <button ref={closeRef} onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  )
}
