const posts = [
  {
    title: "Introducing Phanera Capital",
    description:
      "Why we are building an operator-led firm focused only on African consumer health.",
  },
  {
    title: "Who pays for health care in Africa",
    description:
      "What out-of-pocket spending means for founders building consumer health products.",
  },
  {
    title: "A founder's guide to NAFDAC",
    description:
      "Practical notes on regulation and compliance for early-stage health companies.",
  },
];

export function News() {
  return (
    <section className="section-space" id="news">
      <div className="site-container">
        <p className="eyebrow">News and insights</p>
        <h2 className="section-title">From the Phanera desk.</h2>
        <div className="mt-12 grid gap-[22px] md:grid-cols-3">
          {posts.map((post) => (
            <article
              className="rounded border-t-4 border-teal bg-white p-7"
              key={post.title}
            >
              <time className="text-[13px] font-bold text-ochre">
                Coming soon
              </time>
              <h3 className="mb-2.5 mt-2.5 text-[21px]">{post.title}</h3>
              <p className="mb-3.5 mt-0 text-[15px] text-muted">
                {post.description}
              </p>
              <span className="text-sm font-bold text-teal">Coming soon →</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
