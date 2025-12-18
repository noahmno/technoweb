import { createMessage } from '@/lib/messages'

export default function ContactForm() {
  return (
    <form action={createMessage} className="flex flex-col gap-4 max-w-md">
      <input className="bg-slate-900 border border-slate-700 p-3 rounded focus:outline-none focus:border-sky-400"
      name="firstName" placeholder="First name" required />
      <input className="bg-slate-900 border border-slate-700 p-3 rounded focus:outline-none focus:border-sky-400"
      name="lastName" placeholder="Last name" required />
      <textarea name="content" placeholder="Message" required />
      <button type="submit">Send</button>
    </form>
  )
}