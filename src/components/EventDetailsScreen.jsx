function EventDetailsScreen({ data, onContinue }) {
  const { wedding } = data
  const directionsFor = (place) => place.map || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.name)}`
  const events = [
    { title: wedding.church.title || 'The ceremony', ...wedding.church },
    { title: wedding.reception.title || 'The reception', ...wedding.reception },
  ]

  return (
    <section className="event-details-screen" aria-label="Wedding ceremony and reception details">
      <p className="event-kicker">{data.story.eventKicker}</p>
      <h1>{data.story.eventTitle}</h1>
      <p className="event-date">{wedding.dateLabel}</p>
      <div className="event-cards">
        {events.map((event) => (
          <article className="event-detail-card" key={event.title}>
            <span className="event-flower" aria-hidden="true">✿</span>
            <p className="event-card-kicker">{event.title}</p>
            <h2>{event.name}</h2>
            <p className="event-time">{event.time}</p>
            <a className="directions-link" href={directionsFor(event)} target="_blank" rel="noreferrer">{data.story.directionsLabel} ↗</a>
          </article>
        ))}
      </div>
      <button className="unsend-button" type="button" onClick={onContinue}>{data.story.rsvpButton} →</button>
    </section>
  )
}

export default EventDetailsScreen
