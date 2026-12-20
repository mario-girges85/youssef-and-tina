function ForeverScreen({ data, onContinue }) {
  return (
    <section className="forever-screen" aria-label="The story continues">
      <h1>{data.story.foreverTitle}</h1>
      <div className="forever-gallery">
        {data.photos.slice(0, 4).map((src, index) => (
          <figure className={`forever-photo forever-photo--${index + 1}`} key={src}>
            <img src={src} alt={`${data.couple.groom} and ${data.couple.bride}, ${data.story.photoAlt} ${index + 1}`} onError={(event) => { event.currentTarget.style.display = 'none' }} />
          </figure>
        ))}
      </div>
      <button className="unsend-button forever-continue" type="button" onClick={onContinue}>{data.story.notesButton} →</button>
    </section>
  )
}

export default ForeverScreen
