import { useEffect, useState } from 'react'

function ChatScreen({ data, guestName, groomFirstName, brideFirstName, onContinue }) {
  const [stage, setStage] = useState(0)
  const [showCoupleReply, setShowCoupleReply] = useState(false)
  const [messageDeleted, setMessageDeleted] = useState(false)
  const [showReveal, setShowReveal] = useState(false)
  const story = data.story
  const guestLabel = !guestName?.trim() || guestName.trim().toLowerCase() === 'friend' ? 'You' : guestName.trim()
  const coupleLabel = `${groomFirstName} & ${brideFirstName}`

  useEffect(() => {
    if (stage !== 1) return
    const timer = window.setTimeout(() => setShowCoupleReply(true), 4000)
    return () => window.clearTimeout(timer)
  }, [stage])

  useEffect(() => {
    if (stage !== 2) return
    const timer = window.setTimeout(() => setShowReveal(true), 4000)
    return () => window.clearTimeout(timer)
  }, [stage])

  function advance() { setStage((value) => Math.min(value + 1, 4)) }

  return (
    <section className="message-card" aria-label="A conversation with the couple" onClick={stage === 0 ? advance : undefined}>
      <header className="message-header">
        <div className="message-avatar"><img src={data.photos[0]} alt="" /></div>
        <div><b>{groomFirstName} &amp; {brideFirstName}</b><small>{story.onlineLabel}</small></div>
        <span className="more-dots" aria-hidden="true">•••</span>
      </header>
      <div className={`message-body ${showReveal ? 'message-body--blurred' : ''}`}>
        {stage >= 1 && <><div className="guest-label chat-message">{guestLabel}</div><div className={`wrong-message chat-message ${messageDeleted ? 'deleted-message' : ''}`}>{messageDeleted ? 'You deleted this message' : story.wrongMessage}</div>{showCoupleReply && <><div className="guest-label chat-message reply-sender">{coupleLabel}</div><div className="reply-bubble chat-message">{story.replyOne}</div><button className="delete-warning chat-message" onClick={(event) => { event.stopPropagation(); setMessageDeleted(true); advance() }}><span aria-hidden="true">⚠</span> Delete the message you sent</button></>}</>}
        {stage >= 2 && <><div className="guest-label chat-message reply-sender">{coupleLabel}</div><div className="reply-bubble chat-message">{story.replyTwo}</div></>}
        {stage === 0 && <button className="chat-compose" onClick={(event) => { event.stopPropagation(); advance() }} aria-label="Tap to send the message">Message…</button>}
      </div>
      {showReveal && <div className="chat-reveal"><p><strong>Even Tina once did it before and sent a wrong message by mistake.</strong></p><p>See what happened.</p><button className="unsend-button" onClick={onContinue}>Continue <span aria-hidden="true">→</span></button></div>}
    </section>
  )
}

export default ChatScreen
