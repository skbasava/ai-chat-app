import { redirect } from 'next/navigation'

export default async function ChatIndexPage() {
  redirect('/chat/new')
}
