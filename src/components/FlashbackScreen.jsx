function FlashbackScreen({ data, groomFirstName, brideFirstName, onContinue }) {
  return (
    <section className="flashback-screen" aria-label="Christina’s message and Youssef’s reply">
      <h1>{data.story.flashbackTitle}</h1>
      <p className="flashback-intro">{data.story.flashbackIntro}</p>
      <div className="sender-name">{brideFirstName.toUpperCase()}</div>
      <div className="flashback-reply christina-message">{data.story.shrimpMessage}</div>
      <p className="message-overline reply-name">{groomFirstName.toUpperCase()} REPLIED</p>
      <div className="flashback-reply">{data.story.shrimpReply}</div>
      <p className="message-hint">{data.story.shrimpNote}</p>
      <button className="unsend-button" type="button" onClick={onContinue}>{data.story.continueLabel} →</button>
    </section>
  )
}

export default FlashbackScreen
