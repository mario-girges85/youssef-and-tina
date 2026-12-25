function DressCodeScreen({ data }) {
  return (
    <section className="dress-code-screen" aria-label="Wedding dress code">
      <p className="rsvp-kicker">A LITTLE NOTE FOR OUR GUESTS</p>
      <h1>Before the big day</h1>
      <p className="dress-code-no-kids">Adults only, please. We kindly ask that children not attend.</p>
      <div className="dress-code-card">
        <h2>Dress code</h2>
        <p><strong>For men</strong><span>Formal attire</span></p>
        <p><strong>For women</strong><span>Please wear pink, olive, burgundy, yellow, or brown.</span></p>
        <div className="dress-code-swatches" aria-label="Pink, olive, burgundy, yellow, and brown">
          {["var(--pink)", "var(--olive)", "var(--burgundy)", "var(--yellow)", "var(--brown)"].map((color) => <i key={color} style={{ background: color }} />)}
        </div>
      </div>
      <p className="dress-code-thanks">Thank you for celebrating with us 🤍</p>
    </section>
  )
}

export default DressCodeScreen
