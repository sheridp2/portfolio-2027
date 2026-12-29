export default function Panel({ blade }) {
  return (
    <section className="panel" style={{ '--blade-color': blade.color }}>
      <h1>{blade.label}</h1>
      <p>Content for {blade.label} goes here.</p>
    </section>
  )
}
