function MessagesScreen({ data, onContinue }) {
  const notes = data.story.notes
  return (
    <section className="messages-screen" aria-label="Messages from the couple">
      <p className="messages-kicker">A FEW WORDS, FROM THE HEART</p>
      <h1>{notes.title}</h1>
      <div className="notes-grid">
        <article className="love-note">
          <p className="note-route">{data.couple.groom.split(' ')[0]} <span>to</span> {data.couple.bride.split(' ')[0]}</p>
          <p className="note-copy note-copy--rtl" dir="rtl" lang="ar">{notes.groomToBride}</p>
          {notes.groomToBrideAttribution && <p className="note-attribution">{notes.groomToBrideAttribution}</p>}
        </article>
        <article className="love-note">
          <p className="note-route">{data.couple.bride.split(' ')[0]} <span>to</span> {data.couple.groom.split(' ')[0]}</p>
          <p className="note-copy">{notes.brideToGroom}</p>
        </article>
      </div>
      <button className="unsend-button notes-continue" type="button" onClick={onContinue}>{notes.continueLabel} →</button>
    </section>
  )
}

export default MessagesScreen
