export function showBrowserNotification(title, body){
  if(!('Notification' in window)){
    alert('Browser does not support notifications')
    return
  }
  if(Notification.permission === 'granted'){
    new Notification(title, { body })
  } else if(Notification.permission !== 'denied'){
    Notification.requestPermission().then(p=>{
      if(p === 'granted') new Notification(title, { body })
    })
  } else {
    alert(`${title}\n\n${body}`)
  }
}

export function scheduleNotification(title, body, delaySeconds, onScheduled){
  const id = setTimeout(()=>{
    showBrowserNotification(title, body)
  }, Math.max(0, (delaySeconds||0))*1000)
  if(onScheduled) onScheduled(id)
  return id
}
