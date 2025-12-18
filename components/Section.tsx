import { ReactNode } from 'react'

type SectionProps = {
  id: string
  title?: string
  children: ReactNode
}

export default function Section({ id, title, children }: SectionProps) {
  return (
    <section
      id={id}
      className="min-h-screen px-6 py-32 bg-slate-900 text-white"
    >
      <div className="max-w-5xl mx-auto">
        {title && (
          <h2 className="text-4xl font-bold mb-12">{title}</h2>
        )}
        {children}
      </div>
    </section>
  )
}