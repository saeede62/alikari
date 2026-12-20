const steps = [
  {
    number: '01',
    title: 'Sourcing',
    copy: 'Agronomists visit partner farms before harvest and reserve lots by variety, grade and volume.',
  },
  {
    number: '02',
    title: 'Quality control',
    copy: 'Samples are inspected in daylight for colour, moisture and calibration, then laboratory tested.',
  },
  {
    number: '03',
    title: 'Packing & documentation',
    copy: 'Goods are packed in food-grade materials and matched to certificates, invoices and bills of lading.',
  },
  {
    number: '04',
    title: 'Delivery',
    copy: 'Containers move by sea, road or rail with live tracking and a named coordinator on every shipment.',
  },
]

export default function Process() {
  return (
    <section className="section section--sand" id="process">
      <div className="wrap">
        <div className="section__head">
          <p className="eyebrow">How we work</p>
          <h2 className="h2">Four careful steps between soil and shelf.</h2>
        </div>

        <div className="process__grid">
          {steps.map((step) => (
            <div className="process-step" key={step.number}>
              <span className="process-step__num">{step.number}</span>
              <h3 className="h3">{step.title}</h3>
              <p>{step.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
