const offices = [
  { city: 'Rotterdam', note: 'Headquarters' },
  { city: 'Dubai', note: 'Gulf desk' },
  { city: 'Hamburg', note: 'European logistics' },
]

export default function Contact() {
  return (
    <section className="section section--cream" id="contact">
      <div className="wrap contact__grid">
        <div className="contact__copy">
          <p className="eyebrow">Contact</p>

          <h2>Let&rsquo;s trade in the light.</h2>

          <p className="lede">
            Tell us what you need, when you need it and where it has to arrive.
            We answer every enquiry within one working day.
          </p>

          <a className="contact__mail" href="mailto:trade@alikari.com">
            trade@alikari.com
          </a>

          <div className="hero__actions">
            <a className="btn btn--solid" href="mailto:trade@alikari.com">
              Request a quotation
            </a>
          </div>
        </div>

        <div className="offices">
          {offices.map((office) => (
            <div className="office" key={office.city}>
              <span className="office__city">{office.city}</span>
              <span className="office__note">{office.note}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
