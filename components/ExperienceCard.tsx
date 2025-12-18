import { ReactNode } from 'react'

type Props = {
  title: string
  place: string
  children: ReactNode
}

export default function ExperienceCard({ title, place, children }: Props) {
  return (
    <div className="bg-slate-800 p-6 rounded-xl shadow">
      <h3 className="text-xl font-semibold text-sky-400">{title}</h3>
      <p className="text-sm text-slate-400 mb-3">{place}</p>
      <div className="text-slate-300">{children}</div>
    </div>
  )
}