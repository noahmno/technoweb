type Props = {
  name: string
}

export default function SkillBadge({ name }: Props) {
  return (
    <span className="px-4 py-2 bg-slate-800 rounded-full text-sm text-slate-200">
      {name}
    </span>
  )
}