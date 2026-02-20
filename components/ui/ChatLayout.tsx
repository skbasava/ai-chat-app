'use client';

import { Sidebar } from './Sidebar'
import { ChatHeader } from './ChatHeader'

export function ChatLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen">
      <Sidebar initialChats={[]} />
      <div className="flex flex-1 flex-col">
        <ChatHeader />
        <main className="flex-1 overflow-hidden">{children}</main>
      </div>
    </div>
  )
}
