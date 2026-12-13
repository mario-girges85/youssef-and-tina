function GuestMessageScreen({ data, onContinue }) {
  const { notes } = data.story
  return (
    <section className="guest-message-screen" aria-label="A message from the couple to the guest">
      <p className="messages-kicker">A MESSAGE FOR YOU</p>
      <article className="guest-note">
        <p className="note-route">{notes.guestLabel}</p>
        <p className="note-copy">{notes.coupleToGuest}</p>
      </article>
      <button className="unsend-button guest-note-continue" type="button" onClick={onContinue}>{notes.detailsButton} →</button>
    </section>
  )
}

export default GuestMessageScreen
