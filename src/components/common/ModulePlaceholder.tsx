
interface ModulePlaceholderProps {
  title: string
  description: string
}

export default function ModulePlaceholder({
  title,
  description,
}: ModulePlaceholderProps) {
  return (
    <section className="module-placeholder">
      <h1>{title}</h1>
      <p>{description}</p>
      <p>Module development is in progress.</p>
    </section>
  )
}
