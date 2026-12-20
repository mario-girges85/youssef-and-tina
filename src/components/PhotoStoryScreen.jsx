function PhotoStoryScreen({ data, onContinue }) {
  return (
    <section className="photo-story" aria-label="Shrimp and the story that followed">
      <p className="photo-story-kicker">{data.story.galleryKicker}</p>
      <div className="gallery-heading">
        <h1>{data.story.galleryTitle}</h1>
        <p>{data.story.gallerySubtitle}</p>
      </div>
      <div className="memory-grid">
        {data.story.gallery.map((caption, index) => (
          <article className="memory-card" key={caption}>
            <div className="memory-image">
              <img src={data.photos[index]} alt={`${data.couple.groom} and ${data.couple.bride}, ${data.story.memoryAlt} ${index + 1}`} onError={(event) => { event.currentTarget.style.display = 'none' }} />
              <span>{data.story.photoLabel} {String(index + 1).padStart(2, '0')}</span>
            </div>
            <p>{caption}</p>
          </article>
        ))}
      </div>
      <p className="photo-story-ending">{data.story.galleryEnding}</p>
      <button className="unsend-button photo-story-continue" type="button" onClick={onContinue}>{data.story.countdownButton} →</button>
    </section>
  )
}

export default PhotoStoryScreen
