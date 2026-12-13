function WelcomeScreen({ data, guestName, groomFirstName, brideFirstName, onOpen }) {
  return (
    <section className="welcome-card" aria-label="Wedding invitation opening">
      <div className="chat-heading">
        <div className="avatar" aria-hidden="true">{groomFirstName.charAt(0)}</div>
        <div>
          <p className="couple-name">{groomFirstName} &amp; {brideFirstName}</p>
          <p className="chat-status">typing...</p>
        </div>
      </div>
      <div className="greeting">Hi {guestName} 👋</div>
      <h1>{data.story.intro}</h1>
      <p className="hint">{data.story.chatHint}</p>
      <button className="open-chat" type="button" onClick={onOpen}>
        Open chat <span aria-hidden="true">↗</span>
      </button>
    </section>
  )
}

export default WelcomeScreen
