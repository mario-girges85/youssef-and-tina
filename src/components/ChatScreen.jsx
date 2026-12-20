function ChatScreen({ data, guestName, groomFirstName, brideFirstName, messageDeleted, onUnsend, onContinue }) {
  return (
    <section className="message-card" aria-label="A conversation with the couple">
      <header className="message-header">
        <div className="message-avatar">{groomFirstName.charAt(0)}</div>
        <div><b>{groomFirstName} &amp; {brideFirstName}</b><small>{data.story.onlineLabel}</small></div>
        <span className="more-dots" aria-hidden="true">•••</span>
      </header>
      <div className="message-body">
        <div className="guest-label">{(guestName || data.story.guestFallback || '').toUpperCase()}</div>
        {messageDeleted ? (
          <>
            <div className="deleted-message">{data.story.deletedMessage}</div>
            <div className="reply-bubble short-reply">{data.story.deletedReply}</div>
            <h2>{data.story.wrongMomentLine}</h2>
            <button className="unsend-button" type="button" onClick={onContinue}>{data.story.continueButton} <span aria-hidden="true">→</span></button>
          </>
        ) : (
          <>
            <div className="wrong-message">{data.story.wrongMessage}</div>
            <p className="message-caption">{data.story.wrongCaption}</p>
            <p className="message-subtitle">{data.story.wrongSubtitle}</p>
            <div className="reply-bubble">{data.story.replyOne}</div>
            <div className="reply-bubble short-reply">{data.story.replyTwo}</div>
            <p className="message-hint">{data.story.unsendHint}</p>
            <button className="unsend-button" type="button" onClick={onUnsend}>{data.story.unsendButton}</button>
          </>
        )}
      </div>
    </section>
  )
}

export default ChatScreen
