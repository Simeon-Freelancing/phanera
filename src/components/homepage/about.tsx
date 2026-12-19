export function About() {
  const facts = [
    ["One sector", "Consumer health, and nothing else"],
    ["Africa first", "Then selected global markets"],
    ["Early stage", "Post-MVP companies with early users or revenue"],
    ["Hands on", "An operating partner in the room, not just a cheque"],
  ];

  return (
    <section className="section-space" id="about">
      <div className="site-container grid items-start gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
        <div>
          <p className="eyebrow">Who we are</p>
          <h2 className="section-title">
            An early-stage VC that builds alongside its founders.
          </h2>
          <hr className="section-rule" />
          <p>
            Phanera Capital is an early-stage venture capital firm that invests
            only in consumer health in Africa.
          </p>
          <p>
            We back companies that already have a working product, and we stay
            close. Our partners help founders with operations, regulation,
            distribution and fundraising, so they can scale quickly and reach a
            Series A or an acquisition.
          </p>
          <p>
            <strong>We are operators first.</strong> We have built and run
            businesses in this market, and we invest like it.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-0.5 border-2 border-sand-dark bg-sand-dark sm:grid-cols-2">
          {facts.map(([title, detail]) => (
            <div className="bg-white p-6" key={title}>
              <strong className="mb-1 block font-serif text-[26px] font-normal text-teal">
                {title}
              </strong>
              <span className="text-sm text-muted">{detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
